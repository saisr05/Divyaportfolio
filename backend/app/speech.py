"""Local speech-to-text with faster-whisper. Audio never leaves this PC."""

import asyncio
import io
import threading

from faster_whisper import WhisperModel

from .config import settings

_model: WhisperModel | None = None
_load_error: str | None = None
_lock = threading.Lock()


class SpeechUnavailable(Exception):
    """The Whisper model could not be loaded (not downloaded yet, or blocked)."""


def _load() -> WhisperModel:
    global _model, _load_error
    with _lock:
        if _model is not None:
            return _model
        if _load_error:
            raise SpeechUnavailable(_load_error)
        try:
            _model = WhisperModel(settings.whisper_model, device="cpu", compute_type="int8")
        except Exception as exc:  # download blocked, folder missing, etc.
            _load_error = f"{type(exc).__name__}: {exc}"[:300]
            raise SpeechUnavailable(_load_error) from exc
        return _model


def _transcribe_sync(data: bytes, language: str) -> str:
    model = _load()
    segments, _info = model.transcribe(
        io.BytesIO(data),
        language=language,
        beam_size=5,
        vad_filter=True,  # skip silence so short recordings don't produce noise
    )
    return " ".join(segment.text.strip() for segment in segments).strip()


async def transcribe(data: bytes, language: str) -> str:
    """Run Whisper in a worker thread so the API stays responsive while it works."""
    return await asyncio.to_thread(_transcribe_sync, data, language)
