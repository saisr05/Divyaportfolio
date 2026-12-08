import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, Eye, EyeOff, FileQuestion, FileText } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import { useAssetExists } from '../hooks/useAssetExists.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Resume() {
  const exists = useAssetExists(profile.resume, 'pdf')
  const [showPreview, setShowPreview] = useState(false)

  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionHeading index="08" eyebrow="Resume" title="Take a closer look" />

        <Reveal className="glass-card resume-card">
          <span className="icon-tile icon-tile--lg">
            {exists === false ? <FileQuestion size={26} /> : <FileText size={26} />}
          </span>
          <div className="resume-body">
            <h3>{exists === false ? 'Resume coming soon' : 'Resume (PDF)'}</h3>
            <p className="muted">
              {exists === false
                ? 'My resume has not been uploaded yet. Please reach out through the contact section in the meantime.'
                : 'View the resume right here, open it in a new tab, or download a copy.'}
            </p>
          </div>
          <div className="resume-actions">
            {exists ? (
              <>
                <button
                  type="button"
                  className="btn btn-primary"
                  aria-expanded={showPreview}
                  aria-controls="resume-preview"
                  onClick={() => setShowPreview((v) => !v)}
                >
                  {showPreview ? <EyeOff size={18} /> : <Eye size={18} />}
                  {showPreview ? 'Hide' : 'View'}
                </button>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                  <ExternalLink size={18} /> Open in new tab
                </a>
                <a href={profile.resume} download className="btn btn-glass">
                  <Download size={18} /> Download
                </a>
              </>
            ) : (
              <button type="button" className="btn btn-glass" disabled>
                <Download size={18} /> {exists === null ? 'Checking…' : 'Not available yet'}
              </button>
            )}
          </div>

          <AnimatePresence initial={false}>
            {exists && showPreview && (
              <motion.div
                id="resume-preview"
                className="resume-preview"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <iframe src={profile.resume} title="Resume preview" />
                <p className="muted resume-fallback">
                  Preview not showing? Use <strong>Open in new tab</strong> or <strong>Download</strong> above.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
