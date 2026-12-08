"""Okta client-credentials auth + LiteLLM gateway chat call."""

import time
from urllib.parse import parse_qsl

import httpx

from .config import settings

_token: str | None = None
_token_expiry: float = 0.0


async def _get_token(client: httpx.AsyncClient, force: bool = False) -> str:
    global _token, _token_expiry
    if not force and _token and time.time() < _token_expiry - 60:
        return _token

    resp = await client.post(
        settings.okta_endpoint,
        data={"grant_type": "client_credentials", "scope": settings.okta_scope},
        auth=(settings.okta_client_id, settings.okta_client_secret),
        headers={"Accept": "application/json"},
        timeout=settings.okta_timeout,
    )
    resp.raise_for_status()
    payload = resp.json()
    _token = payload["access_token"]
    _token_expiry = time.time() + int(payload.get("expires_in", 300))
    return _token


async def chat_completion(messages: list[dict]) -> str:
    """Send messages to the gateway and return the assistant's reply text."""
    url = f"{settings.gateway_url}{settings.gateway_chat_path}"
    params = dict(parse_qsl(settings.api_version.lstrip("?")))
    body = {
        "model": settings.model,
        "messages": messages,
        # Newer GPT models (> 4.1) use max_completion_tokens and ignore custom temperature.
        "max_completion_tokens": settings.max_output_tokens,
    }

    async with httpx.AsyncClient(verify=settings.verify, timeout=60) as client:
        for attempt in range(2):
            token = await _get_token(client, force=attempt == 1)
            headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
            if settings.project_name:
                headers[settings.project_header] = settings.project_name

            resp = await client.post(url, params=params, headers=headers, json=body)
            if resp.status_code == 401 and attempt == 0:
                continue  # token may have been revoked/expired: refresh once and retry
            resp.raise_for_status()
            return resp.json()["choices"][0]["message"]["content"].strip()

    raise RuntimeError("Gateway request failed")
