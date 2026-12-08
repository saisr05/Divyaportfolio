import { about } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Window from './Window.jsx'

const { facts } = about

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading index="01" eyebrow="About" title="Building practical tech, one idea at a time" />

        <div className="about-grid">
          <Reveal className="about-copy">
            <p>{about.summary}</p>
            <h3 className="mini-title">Interests</h3>
            <ul className="badge-list">
              {about.interests.map((interest) => (
                <li key={interest} className="badge">
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <Window title="about.json" bodyClassName="code-body">
              <h3 className="sr-only">Education snapshot</h3>
              <dl className="sr-only">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ol className="code" aria-hidden="true">
                <li>
                  <span className="syn-punct">{'{'}</span>
                </li>
                {facts.map((fact, i) => (
                  <li key={fact.label}>
                    <span className="code-line is-indented">
                      <span className="syn-key">"{fact.label}"</span>
                      <span className="syn-punct">: </span>
                      <span className="syn-string">"{fact.value}"</span>
                      {i < facts.length - 1 && <span className="syn-punct">,</span>}
                      {fact.verify && import.meta.env.DEV && (
                        <span className="verify-flag" title="Marked for verification in portfolio.js">
                          verify
                        </span>
                      )}
                    </span>
                  </li>
                ))}
                <li>
                  <span className="syn-punct">{'}'}</span>
                </li>
              </ol>
            </Window>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
