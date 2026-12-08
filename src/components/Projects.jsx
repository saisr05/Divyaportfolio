import { ExternalLink, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import { GithubIcon } from './icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Things I’ve built"
          subtitle="Academic and personal projects spanning full stack development, AI integration and machine learning."
        />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={0.08 * i} className="glass-card project-card">
              <div className="project-top">
                <span className="icon-tile icon-tile--lg">
                  <FolderGit2 size={24} />
                </span>
                <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <ul className="feature-list">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <ul className="badge-list">
                {project.tech.map((t) => (
                  <li key={t} className="badge badge--sm">
                    {t}
                  </li>
                ))}
              </ul>
              {(project.github || project.demo) && (
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-pill">
                      <GithubIcon size={16} /> Code
                      <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-pill">
                      <ExternalLink size={16} /> Live demo
                      <span className="sr-only"> of {project.title} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
