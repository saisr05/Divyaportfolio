"""Settings loaded from backend/.env (or real environment variables)."""

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


def _get(name: str, default: str = "") -> str:
    return os.getenv(name, default).strip().strip('"').strip("'")


@dataclass(frozen=True)
class Settings:
    okta_endpoint: str = _get("OKTA_TOKEN_GEN_ENDPOINT")
    okta_client_id: str = _get("OKTA_CLIENT_ID")
    okta_client_secret: str = _get("OKTA_CLIENT_SECRET")
    okta_scope: str = _get("OKTA_SCOPE")
    okta_timeout: float = float(_get("OKTA_TIMEOUT", "120"))

    gateway_url: str = _get("AI_GATEWAY_URL").rstrip("/")
    gateway_chat_path: str = _get("AI_GATEWAY_CHAT_PATH", "/chat/completions")
    project_name: str = _get("AI_GATEWAY_PROJECT_NAME")
    project_header: str = _get("AI_GATEWAY_PROJECT_HEADER", "x-project-name")
    model: str = _get("GPT_MODEL")
    api_version: str = _get("GPT_VERSION", "api-version=2025-04-01-preview")
    cert_path: str = _get("CERT_PEM_PATH")

    # Local speech-to-text: a Whisper size name ("base", "small") or a folder with a converted model.
    whisper_model: str = _get("WHISPER_MODEL", "base")

    max_output_tokens: int = int(_get("MAX_OUTPUT_TOKENS", "800"))
    rate_limit_per_minute: int = int(_get("RATE_LIMIT_PER_MINUTE", "10"))
    allowed_origins: tuple[str, ...] = tuple(
        o.strip() for o in _get("ALLOWED_ORIGINS", "http://localhost:5173").split(",") if o.strip()
    )

    def missing(self) -> list[str]:
        required = {
            "OKTA_TOKEN_GEN_ENDPOINT": self.okta_endpoint,
            "OKTA_CLIENT_ID": self.okta_client_id,
            "OKTA_CLIENT_SECRET": self.okta_client_secret,
            "OKTA_SCOPE": self.okta_scope,
            "AI_GATEWAY_URL": self.gateway_url,
            "GPT_MODEL": self.model,
        }
        return [k for k, v in required.items() if not v]

    @property
    def verify(self) -> bool | str:
        """TLS verification: custom CA bundle if provided and present, otherwise defaults."""
        return self.cert_path if self.cert_path and Path(self.cert_path).is_file() else True


settings = Settings()
