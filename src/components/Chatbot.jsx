import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Briefcase, Code, Heart, Mic, RotateCcw, Sparkles, Square, Target, Volume2, VolumeX, X } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import { LANGUAGES, canSpeak, speak, stopSpeaking, useSpeechInput } from '../hooks/useSpeech.js'
import '../styles/chatbot.css'

const API_URL = import.meta.env.VITE_API_URL || '/api'
const MAX_CHARS = 600
const STORAGE_KEY = 'divya-chat-v1'
const MAX_SAVED = 40

/** Restore the previous conversation (stored only in this browser). */
function loadSaved() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    const messages = Array.isArray(data.messages)
      ? data.messages
          .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content)
          .slice(-MAX_SAVED)
      : []
    return {
      messages,
      followups: Array.isArray(data.followups) ? data.followups.filter((s) => typeof s === 'string').slice(0, 3) : [],
      language: LANGUAGES[data.language] ? data.language : 'en',
      speakOn: Boolean(data.speakOn),
    }
  } catch {
    return { messages: [], followups: [], language: 'en', speakOn: false }
  }
}

const SUGGESTIONS = [
  { icon: Code, label: 'Skills & tech stack', prompt: 'What are your key skills and tech stack?' },
  { icon: Briefcase, label: 'Experience', prompt: 'Tell me about your internship experience.' },
  { icon: Heart, label: 'Hobbies & vibe', prompt: 'What do you enjoy outside of work?' },
  { icon: Target, label: 'Goals & vision', prompt: 'What are your career goals and long-term vision?' },
]
const QUICK_REPLIES = ['Projects', 'Education', 'Certifications', 'Values']

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Animated gradient orb used as the assistant's avatar. */
function AiOrb({ size = 40, thinking = false }) {
  return (
    <span className={`ai-orb${thinking ? ' is-thinking' : ''}`} style={{ '--orb': `${size}px` }} aria-hidden="true">
      <span className="ai-orb__swirl" />
      <span className="ai-orb__gloss" />
      <span className="ai-orb__eyes">
        <i />
        <i />
      </span>
    </span>
  )
}

/** Reveals text progressively, like the reply is being typed live. */
function Typewriter({ text, onDone, onTick }) {
  // Split by visible characters so Telugu and Hindi letters are never cut in half.
  const chars = useMemo(
    () =>
      typeof Intl !== 'undefined' && Intl.Segmenter
        ? Array.from(new Intl.Segmenter().segment(text), (s) => s.segment)
        : Array.from(text),
    [text],
  )
  const [count, setCount] = useState(() => (prefersReducedMotion() ? chars.length : 0))

  useEffect(() => {
    if (count >= chars.length) {
      onDone?.()
      return undefined
    }
    const id = setTimeout(() => {
      setCount((c) => Math.min(chars.length, c + 3))
      onTick?.()
    }, 12)
    return () => clearTimeout(id)
  }, [count, chars, onDone, onTick])

  return (
    <>
      {chars.slice(0, count).join('')}
      {count < chars.length && <span className="chat-caret" />}
    </>
  )
}

export default function Chatbot() {
  const [saved] = useState(loadSaved)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(saved.messages)
  const [followups, setFollowups] = useState(saved.followups)
  const [language, setLanguage] = useState(saved.language)
  const [speakOn, setSpeakOn] = useState(saved.speakOn)
  const [speakNote, setSpeakNote] = useState('')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const voice = useSpeechInput(language, (text) => send(text))

  // Keep the conversation in this browser so it survives a refresh.
  useEffect(() => {
    try {
      const clean = messages.filter((m) => !m.error).map(({ role, content }) => ({ role, content }))
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ messages: clean.slice(-MAX_SAVED), followups, language, speakOn }))
    } catch {
      /* storage unavailable (private mode): the chat still works, it just isn't saved */
    }
  }, [messages, followups, language, speakOn])

  useEffect(() => {
    if (!open) {
      stopSpeaking()
      voice.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => () => stopSpeaking(), [])

  const scrollToEnd = () => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }

  useEffect(scrollToEnd, [messages, loading])

  useEffect(() => {
    const id = setTimeout(() => setShowHint(true), 2500)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    setShowHint(false)
    const focusId = setTimeout(() => inputRef.current?.focus(), 250)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusId)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const send = async (text) => {
    const content = text.trim().slice(0, MAX_CHARS)
    if (!content || loading) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setFollowups([])
    setInput('')
    setSpeakNote('')
    stopSpeaking()
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.filter((m) => !m.error).map(({ role, content }) => ({ role, content })),
          language,
        }),
      })
      const data = await res.json().catch(() => ({}))
      // FastAPI sends `detail` as a string for our errors but as a list of objects for validation errors.
      if (!res.ok) throw new Error(typeof data.detail === 'string' ? data.detail : 'Sorry, something went wrong. Please try again.')
      setMessages((m) => [...m, { role: 'assistant', content: data.reply, animate: true }])
      setFollowups(Array.isArray(data.suggestions) ? data.suggestions.slice(0, 3) : [])
      if (speakOn && !speak(data.reply, language)) {
        setSpeakNote(`No ${LANGUAGES[language].name} voice is installed on this device.`)
      }
    } catch (err) {
      const msg = err instanceof TypeError ? 'I can’t reach the assistant right now. Please try again later.' : err.message
      setMessages((m) => [...m, { role: 'assistant', content: msg, error: true }])
    } finally {
      setLoading(false)
    }
  }

  const finishTyping = (index) =>
    setMessages((m) => (m[index]?.animate ? m.map((msg, i) => (i === index ? { ...msg, animate: false } : msg)) : m))

  const reset = () => {
    stopSpeaking()
    setMessages([])
    setFollowups([])
    setInput('')
    setSpeakNote('')
    inputRef.current?.focus()
  }

  const changeLanguage = (code) => {
    if (code === language) return
    stopSpeaking()
    voice.stop()
    setSpeakNote('')
    setLanguage(code)
  }

  const toggleSpeak = () => {
    stopSpeaking()
    setSpeakNote('')
    setSpeakOn((v) => !v)
  }

  const isEmpty = messages.length === 0
  const chips = followups.length
    ? followups.map((q) => ({ label: q, prompt: q }))
    : QUICK_REPLIES.map((q) => ({ label: q, prompt: `Tell me about your ${q.toLowerCase()}.` }))
  const note = voice.error || speakNote || 'AI answers based on my resume, so double-check anything important.'

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            id="chatbot-panel"
            className="chatbot"
            role="dialog"
            aria-label={`Chat with ${profile.shortName}'s AI assistant`}
            initial={{ opacity: 0, y: 24, scale: 0.94, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 24, scale: 0.94, filter: 'blur(6px)' }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <span className="chatbot__aurora" aria-hidden="true" />

            <header className="chatbot__header">
              <AiOrb size={40} thinking={loading} />
              <div className="chatbot__title">
                <strong>
                  {profile.shortName}
                  <span className="gradient-text">.AI</span>
                </strong>
                <small>
                  <span className="status-dot" /> {loading ? 'Thinking…' : 'Online · ask me anything'}
                </small>
              </div>
              {!isEmpty && (
                <button type="button" className="chatbot__icon-btn" aria-label="Start a new chat" title="New chat" onClick={reset}>
                  <RotateCcw size={17} />
                </button>
              )}
              <button type="button" className="chatbot__icon-btn" aria-label="Close chat" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </header>

            <div className="chatbot__body" ref={listRef} role="log" aria-live="polite">
              {isEmpty ? (
                <div className="chat-welcome">
                  <AiOrb size={76} />
                  <h3>
                    Hey, I’m <span className="gradient-text">{profile.shortName}’s AI</span>
                  </h3>
                  <p>Ask me about my skills, projects and internships, or what I’m into outside of tech.</p>
                  <div className="chat-cards">
                    {SUGGESTIONS.map(({ icon: Icon, label, prompt }, i) => (
                      <motion.button
                        key={label}
                        type="button"
                        className="chat-card"
                        onClick={() => send(prompt)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 * i + 0.15 }}
                      >
                        <span className="chat-card__icon">
                          <Icon size={16} />
                        </span>
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m, i) => (
                  <motion.div
                    key={i}
                    className={`chat-row chat-row--${m.role}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {m.role === 'assistant' && <AiOrb size={26} />}
                    <div className={`chat-bubble chat-bubble--${m.role}${m.error ? ' is-error' : ''}`}>
                      {m.animate ? (
                        <Typewriter text={m.content} onDone={() => finishTyping(i)} onTick={scrollToEnd} />
                      ) : (
                        m.content
                      )}
                    </div>
                  </motion.div>
                ))
              )}

              {loading && (
                <div className="chat-row chat-row--assistant" aria-label="Assistant is thinking">
                  <AiOrb size={26} thinking />
                  <div className="chat-bubble chat-bubble--assistant chat-thinking">
                    <span className="shimmer-text">Thinking</span>
                    <span className="chat-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {!isEmpty && !loading && (
              <div className="chat-quick" aria-label={followups.length ? 'Suggested follow-up questions' : 'Quick questions'}>
                {chips.map(({ label, prompt }) => (
                  <button key={label} type="button" onClick={() => send(prompt)}>
                    {label}
                  </button>
                ))}
              </div>
            )}

            <form
              className="chatbot__composer"
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
            >
              <div className="composer-tools">
                <div className="chat-lang" role="group" aria-label="Reply language">
                  {Object.entries(LANGUAGES).map(([code, l]) => (
                    <button
                      key={code}
                      type="button"
                      lang={code}
                      className={language === code ? 'is-active' : ''}
                      aria-pressed={language === code}
                      title={`Reply in ${l.name}`}
                      onClick={() => changeLanguage(code)}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
                {canSpeak() && (
                  <button
                    type="button"
                    className={`chat-speak${speakOn ? ' is-active' : ''}`}
                    aria-pressed={speakOn}
                    aria-label="Read replies aloud"
                    title={speakOn ? 'Reading replies aloud' : 'Read replies aloud'}
                    onClick={toggleSpeak}
                  >
                    {speakOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                  </button>
                )}
              </div>
              <div className={`composer-field${voice.listening ? ' is-listening' : ''}`}>
                <Sparkles size={16} className="composer-spark" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  maxLength={MAX_CHARS}
                  readOnly={voice.listening || voice.busy}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    voice.listening ? 'Recording… tap ■ to send' : voice.busy ? 'Transcribing…' : LANGUAGES[language].placeholder
                  }
                  lang={language}
                  aria-label="Your question"
                />
                {voice.supported && (
                  <button
                    type="button"
                    className="composer-mic"
                    aria-label={voice.listening ? 'Stop listening' : `Speak your question in ${LANGUAGES[language].name}`}
                    aria-pressed={voice.listening}
                    disabled={loading || voice.busy}
                    onClick={voice.listening ? voice.stop : voice.start}
                  >
                    {voice.listening ? <Square size={14} fill="currentColor" /> : <Mic size={17} />}
                  </button>
                )}
                <button type="submit" aria-label="Send" disabled={loading || !input.trim()}>
                  <ArrowUp size={18} />
                </button>
              </div>
              <p className="composer-note" role="status">
                {note}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showHint && !open && (
          <motion.button
            type="button"
            className="chatbot-hint"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
          >
            <Sparkles size={14} /> Ask my AI anything
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`chatbot-launcher${open ? ' is-open' : ''}`}
        aria-label={open ? 'Close chat' : 'Chat with the AI assistant'}
        aria-expanded={open}
        aria-controls="chatbot-panel"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" className="launcher-x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span key="orb" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
              <AiOrb size={60} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  )
}
