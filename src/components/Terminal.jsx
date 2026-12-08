import { useEffect, useState } from 'react'
import { terminal } from '../data/portfolio.js'
import Window from './Window.jsx'

const PROMPT = 'divya@portfolio:~$'
const TYPE_SPEED = 45
const OUTPUT_PAUSE = 350
const NEXT_PAUSE = 550

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Hero terminal that types each command, then reveals its output. */
export default function Terminal() {
  const total = terminal.length
  const [step, setStep] = useState(() => (prefersReducedMotion() ? total : 0))
  const [typed, setTyped] = useState(0)
  const [showOutput, setShowOutput] = useState(false)

  useEffect(() => {
    if (step >= total) return undefined
    const cmd = terminal[step].cmd
    let id
    if (typed < cmd.length) {
      id = setTimeout(() => setTyped((t) => t + 1), TYPE_SPEED)
    } else if (!showOutput) {
      id = setTimeout(() => setShowOutput(true), OUTPUT_PAUSE)
    } else {
      id = setTimeout(() => {
        setStep((s) => s + 1)
        setTyped(0)
        setShowOutput(false)
      }, NEXT_PAUSE)
    }
    return () => clearTimeout(id)
  }, [step, typed, showOutput, total])

  return (
    <Window title="divya — zsh — 80×24" className="terminal" bodyClassName="terminal-body">
      <p className="sr-only">
        {terminal.map((t) => `${t.cmd}: ${t.out.join(', ')}`).join('. ')}
      </p>
      <div aria-hidden="true">
        {terminal.slice(0, Math.min(step + 1, total)).map((t, i) => {
          const done = i < step
          return (
            <div key={t.cmd} className="term-block">
              <div className="term-line">
                <span className="term-prompt">{PROMPT}</span> {done ? t.cmd : t.cmd.slice(0, typed)}
                {!done && !showOutput && <span className="term-cursor" />}
              </div>
              {(done || showOutput) &&
                t.out.map((line) => (
                  <div key={line} className={`term-out${t.accent ? ' is-accent' : ''}`}>
                    {line}
                  </div>
                ))}
            </div>
          )
        })}
        {step >= total && (
          <div className="term-line">
            <span className="term-prompt">{PROMPT}</span> <span className="term-cursor" />
          </div>
        )}
      </div>
    </Window>
  )
}
