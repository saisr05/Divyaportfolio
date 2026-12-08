import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Cloud, AI & automation credentials"
        />

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={(i % 4) * 0.06} className="glass-card cert-card">
              <span className="icon-tile">
                <Award size={20} />
              </span>
              <div className="cert-body">
                <h3>{cert.name}</h3>
                {cert.issuer && <p className="muted">{cert.issuer}</p>}
                {(cert.date || cert.credentialId) && (
                  <p className="cert-meta">
                    {cert.date && <span>{cert.date}</span>}
                    {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                  </p>
                )}
                {cert.url && (
                  <a href={cert.url} target="_blank" rel="noopener noreferrer" className="link-pill">
                    <ExternalLink size={14} /> Verify
                    <span className="sr-only"> {cert.name} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
