import { useState } from 'react'
import { AlertCircle, Mail, Send } from 'lucide-react'
import { links, profile } from '../data/portfolio.js'
import { GithubIcon, LinkedinIcon } from './icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const hasEmail = Boolean(links.email)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  // There is no backend: submitting opens the visitor's own email app with a pre-filled draft.
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!hasEmail) return
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Let’s get in touch"
          subtitle={`The quickest way to reach ${profile.shortName} is through LinkedIn or email.`}
        />

        <div className="contact-grid">
          <Reveal className="contact-links">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card contact-link">
              <span className="icon-tile">
                <LinkedinIcon size={20} />
              </span>
              <span>
                <strong>LinkedIn</strong>
                <small>linkedin.com/in/sai-srinivas-paruchuri</small>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            {links.github ? (
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="glass-card contact-link">
                <span className="icon-tile">
                  <GithubIcon size={20} />
                </span>
                <span>
                  <strong>GitHub</strong>
                  <small>{links.github.replace(/^https?:\/\//, '')}</small>
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <div className="glass-card contact-link is-disabled">
                <span className="icon-tile">
                  <GithubIcon size={20} />
                </span>
                <span>
                  <strong>GitHub</strong>
                  <small>Coming soon</small>
                </span>
              </div>
            )}

            {hasEmail ? (
              <a href={`mailto:${links.email}`} className="glass-card contact-link">
                <span className="icon-tile">
                  <Mail size={20} />
                </span>
                <span>
                  <strong>Email</strong>
                  <small>{links.email}</small>
                </span>
              </a>
            ) : (
              <div className="glass-card contact-link is-disabled">
                <span className="icon-tile">
                  <Mail size={20} />
                </span>
                <span>
                  <strong>Email</strong>
                  <small>Coming soon</small>
                </span>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1} as="form" className="glass-card contact-form" onSubmit={handleSubmit}>
            <h3>Send a message by email</h3>
            <p className="muted form-note">
              This form doesn’t send messages itself. It opens a pre-filled draft in your email app.
            </p>

            <label htmlFor="c-name">Name</label>
            <input id="c-name" type="text" required autoComplete="name" value={form.name} onChange={update('name')} />

            <label htmlFor="c-email">Your email</label>
            <input id="c-email" type="email" required autoComplete="email" value={form.email} onChange={update('email')} />

            <label htmlFor="c-message">Message</label>
            <textarea id="c-message" rows="5" required value={form.message} onChange={update('message')} />

            {!hasEmail && (
              <p className="form-warning" role="status">
                <AlertCircle size={16} /> Email isn’t set up yet — please use LinkedIn for now.
              </p>
            )}

            <button type="submit" className="btn btn-primary" disabled={!hasEmail}>
              <Send size={18} /> Open email draft
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
