import { useCallback, useEffect, useRef, useState } from 'react'

/** Language options shared by the chat UI, speech recognition and speech synthesis. */
export const LANGUAGES = {
  en: { label: 'EN', name: 'English', speech: 'en-IN', placeholder: 'Ask me anything…' },
  te: { label: 'తెలుగు', name: 'Telugu', speech: 'te-IN', placeholder: 'ఏదైనా అడగండి…' },
  hi: { label: 'हिन्दी', name: 'Hindi', speech: 'hi-IN', placeholder: 'कुछ भी पूछिए…' },
}

const API_URL = import.meta.env.VITE_API_URL || '/api'
const MAX_RECORD_MS = 30000

const canRecord = () =>
  typeof window !== 'undefined' &&
  Boolean(navigator.mediaDevices?.getUserMedia) &&
  typeof window.MediaRecorder !== 'undefined'

const pickMimeType = () =>
  ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find((t) =>
    window.MediaRecorder.isTypeSupported?.(t),
  ) || ''

/**
 * Voice input: records from the microphone and sends the clip to the local backend,
 * which transcribes it with Whisper (see backend/app/speech.py).
 * Press start to record, press stop to send. `onResult(text)` receives the transcript.
 */
export function useSpeechInput(lang, onResult) {
  const supported = canRecord()
  const recorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)
  const onResultRef = useRef(onResult)
  const langRef = useRef(lang)
  const [listening, setListening] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    onResultRef.current = onResult
    langRef.current = lang
  }, [onResult, lang])

  const releaseMic = () => {
    clearTimeout(timerRef.current)
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  const transcribe = async (blob, language) => {
    setBusy(true)
    try {
      const form = new FormData()
      form.append('audio', blob, 'question.webm')
      form.append('language', language)
      const res = await fetch(`${API_URL}/transcribe`, { method: 'POST', body: form })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(typeof data.detail === 'string' ? data.detail : 'I couldn’t process that recording.')
      }
      const text = (data.text || '').trim()
      if (text) onResultRef.current?.(text)
      else setError('I couldn’t hear a question. Try again, a little closer to the microphone.')
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Voice needs the local backend running. Start it, or type your question.'
          : err.message,
      )
    } finally {
      setBusy(false)
    }
  }

  const stop = useCallback(() => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
  }, [])

  const start = useCallback(async () => {
    if (!supported || recorderRef.current || busy) return
    setError('')
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch (err) {
      setError(
        err.name === 'NotAllowedError' || err.name === 'SecurityError'
          ? 'Microphone access is blocked. Allow the microphone for this site, then try again.'
          : 'No microphone was found. Connect one and try again.',
      )
      return
    }
    streamRef.current = stream
    const type = pickMimeType()
    const recorder = new MediaRecorder(stream, type ? { mimeType: type } : undefined)
    chunksRef.current = []
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunksRef.current.push(event.data)
    }
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
      recorderRef.current = null
      releaseMic()
      setListening(false)
      if (blob.size) transcribe(blob, langRef.current)
      else setError('Nothing was recorded. Try again.')
    }
    recorderRef.current = recorder
    recorder.start()
    setListening(true)
    timerRef.current = setTimeout(stop, MAX_RECORD_MS)
  }, [supported, busy, stop])

  // Stop without sending if the chat closes or the page unmounts.
  useEffect(
    () => () => {
      const recorder = recorderRef.current
      if (recorder) {
        recorder.onstop = null
        if (recorder.state !== 'inactive') recorder.stop()
        recorderRef.current = null
      }
      clearTimeout(timerRef.current)
      streamRef.current?.getTracks().forEach((track) => track.stop())
    },
    [],
  )

  return { supported, listening, busy, error, start, stop }
}

const synthesisSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

/** Reads text aloud with the browser's built-in voices. Returns false when no voice exists for the language. */
export function speak(text, lang) {
  if (!synthesisSupported()) return false
  const code = LANGUAGES[lang].speech
  const voices = window.speechSynthesis.getVoices()
  const voice = voices.find((v) => v.lang === code) || voices.find((v) => v.lang.startsWith(code.slice(0, 2)))
  if (voices.length && !voice) return false
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = code
  if (voice) utterance.voice = voice
  utterance.rate = 1
  window.speechSynthesis.speak(utterance)
  return true
}

export const stopSpeaking = () => {
  if (synthesisSupported()) window.speechSynthesis.cancel()
}

export const canSpeak = synthesisSupported
