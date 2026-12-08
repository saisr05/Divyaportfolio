"""FastAPI backend for the portfolio chatbot.

Run from the backend/ folder:  uvicorn app.main:app --reload --port 8000
"""

import logging
import re
import time
from collections import defaultdict, deque
from typing import Literal

import httpx
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .config import settings
from .gateway import chat_completion
from .knowledge import build_system_prompt
from .speech import SpeechUnavailable
from .speech import transcribe as speech_to_text

log = logging.getLogger("chatbot")
logging.basicConfig(level=logging.INFO)

MAX_HISTORY = 10  # last N messages sent to the model
MAX_USER_CHARS = 600  # what a visitor may type
MAX_HISTORY_CHARS = 4000  # bot replies echoed back in the history can be longer

app = FastAPI(title="Portfolio Chatbot", docs_url=None, redoc_url=None)
app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.allowed_origins),
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)

SYSTEM_PROMPT = build_system_prompt()
_hits: dict[str, deque] = defaultdict(deque)


class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=MAX_HISTORY_CHARS)


class ChatRequest(BaseModel):
    messages: list[Message] = Field(min_length=1, max_length=50)
    language: Literal["en", "te", "hi"] = "en"


class ChatResponse(BaseModel):
    reply: str
    suggestions: list[str] = []


LANGUAGE_NAMES = {"te": "Telugu (use Telugu script)", "hi": "Hindi (use Devanagari script)"}

_FOLLOWUPS_RE = re.compile(r"^[ \t>*_-]*follow-?ups?\s*:\s*(.+)$", re.IGNORECASE | re.MULTILINE)


def _split_followups(text: str) -> tuple[str, list[str]]:
    """Separate the trailing 'FOLLOWUPS: a | b | c' line from the visible reply."""
    matches = list(_FOLLOWUPS_RE.finditer(text))
    if not matches:
        return text.strip(), []
    last = matches[-1]
    reply = (text[: last.start()] + text[last.end() :]).strip()
    items = [re.sub(r"^[\s\-*\d.)]+|[\s*_]+$", "", s) for s in last.group(1).split("|")]
    suggestions = [s[:80] for s in items if 3 <= len(s) <= 120][:3]
    return reply, suggestions


def _language_instruction(language: str) -> str:
    if language not in LANGUAGE_NAMES:
        return ""
    return (
        f"\n\nLANGUAGE: Write your whole answer and the follow-up questions in {LANGUAGE_NAMES[language]}, "
        "even if the visitor writes in English. Keep names, company names, certifications and technical terms "
        "(for example Python, AWS, Evernorth) in English. The 'FOLLOWUPS:' label itself stays in English. "
        "Keep the wording gender-neutral: avoid verb forms and pronouns that reveal gender when speaking as Divya "
        "(prefer passive or noun constructions, for example 'मेरा फोन नंबर साझा नहीं किया जा सकता', and Telugu "
        "forms without gendered endings)."
    )


def _rate_limit(ip: str) -> None:
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= settings.rate_limit_per_minute:
        raise HTTPException(429, "Too many messages — please wait a moment and try again.")
    q.append(now)


@app.get("/api/health")
def health():
    return {"ok": True, "configured": not settings.missing(), "missing": settings.missing()}


MAX_AUDIO_BYTES = 3 * 1024 * 1024  # about 30 seconds of compressed speech
SPEECH_LANGUAGES = {"en", "te", "hi"}


@app.post("/api/transcribe")
async def transcribe(request: Request, audio: UploadFile = File(...), language: str = Form("en")):
    if language not in SPEECH_LANGUAGES:
        raise HTTPException(400, "Unsupported language.")
    _rate_limit(f"stt:{request.client.host if request.client else 'unknown'}")
    data = await audio.read(MAX_AUDIO_BYTES + 1)
    if not data:
        raise HTTPException(400, "No audio received.")
    if len(data) > MAX_AUDIO_BYTES:
        raise HTTPException(413, "That recording is too long. Keep questions under 30 seconds.")
    try:
        text = await speech_to_text(data, language)
    except SpeechUnavailable as exc:
        log.error("Speech model unavailable: %s", exc)
        raise HTTPException(503, "Local speech recognition isn't set up yet. Type your question, or see the README.")
    except Exception:
        log.exception("Transcription failed")
        raise HTTPException(502, "I couldn't process that recording. Please try again.")
    return {"text": text[:MAX_USER_CHARS]}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest, request: Request):
    if req.messages[-1].role != "user":
        raise HTTPException(400, "Last message must be from the user.")
    if len(req.messages[-1].content) > MAX_USER_CHARS:
        raise HTTPException(400, f"Please keep your question under {MAX_USER_CHARS} characters.")
    if settings.missing():
        raise HTTPException(503, "The assistant isn't configured yet.")

    _rate_limit(request.client.host if request.client else "unknown")

    history = [m.model_dump() for m in req.messages[-MAX_HISTORY:]]
    while history and history[0]["role"] != "user":
        history.pop(0)  # the conversation sent to the model should start with the user
    try:
        system = SYSTEM_PROMPT + _language_instruction(req.language)
        raw = await chat_completion([{"role": "system", "content": system}, *history])
    except httpx.HTTPStatusError as e:
        log.error("Gateway/Okta error %s: %s", e.response.status_code, e.response.text[:300])
        if e.response.status_code == 400:
            # Typically the gateway's content filter rejecting the message.
            return ChatResponse(reply="I can only answer questions about Divya's background, skills and projects. Could you rephrase?")
        raise HTTPException(502, "The assistant is unavailable right now. Please try again later.")
    except Exception:
        log.exception("Chat failed")
        raise HTTPException(502, "The assistant is unavailable right now. Please try again later.")
    reply, suggestions = _split_followups(raw)
    return ChatResponse(reply=reply or raw.strip(), suggestions=suggestions)
