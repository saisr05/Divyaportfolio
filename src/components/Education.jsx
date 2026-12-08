import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading index="06" eyebrow="Education" title="Academic background" />

        <div className="edu-grid">
          {education.map((item, i) => (
            <Reveal key={item.institution} delay={0.08 * i} className="glass-card edu-card">
              <span className="icon-tile">
                <GraduationCap size={20} />
              </span>
              <span className="period">{item.period}</span>
              <h3>{item.institution}</h3>
              <p className="edu-degree">{item.degree}</p>
              {item.note && <p className="muted">{item.note}</p>}
              {item.score && <p className="edu-score">{item.score}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
