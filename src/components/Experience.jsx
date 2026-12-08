import { Briefcase } from 'lucide-react'
import { experience } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading index="03" eyebrow="Experience" title="Internships & hands-on learning" />

        <ol className="timeline">
          {experience.map((item, i) => (
            <Reveal as="li" key={item.company} delay={0.05 * i} className="timeline-item">
              <span className="timeline-node" aria-hidden="true">
                <Briefcase size={14} />
              </span>
              <div className="glass-card timeline-card">
                <div className="timeline-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                  </div>
                  {item.period && <span className="period">{item.period}</span>}
                </div>
                <ul className="timeline-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="badge-list">
                  {item.tags.map((tag) => (
                    <li key={tag} className="badge badge--sm">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
