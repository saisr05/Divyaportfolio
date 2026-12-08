import { Cloud, Code2, Database, LayoutTemplate, Server, Sparkles, Wrench } from 'lucide-react'
import { skills } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const icons = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  cloud: Cloud,
  sparkles: Sparkles,
  wrench: Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Technologies I work with"
          subtitle="Languages, frameworks, platforms and tools I have used across coursework, internships and projects."
        />

        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = icons[group.icon] || Code2
            return (
              <Reveal key={group.category} delay={(i % 3) * 0.08} className="glass-card skill-card">
                <div className="skill-head">
                  <span className="icon-tile">
                    <Icon size={20} />
                  </span>
                  <h3>{group.category}</h3>
                </div>
                <ul className="badge-list">
                  {group.items.map((item) => (
                    <li key={item} className="badge">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
