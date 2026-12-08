import { motion } from 'framer-motion'
import { ArrowRight, FileText, Mail } from 'lucide-react'
import { links, profile } from '../data/portfolio.js'
import { GithubIcon, LinkedinIcon } from './icons.jsx'
import Terminal from './Terminal.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="kicker-dot" aria-hidden="true" />
            B.Tech CSE · KL University · Class of 2027
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
          >
            Hi, I’m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p
            className="hero-headline"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
          >
            {profile.headline}
          </motion.p>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease }}
          >
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-glass">
              <Mail size={18} /> Contact Me
            </a>
            <a href="#resume" className="btn btn-ghost">
              <FileText size={18} /> Resume
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedinIcon />
            </a>
            {links.github ? (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GithubIcon />
              </a>
            ) : (
              <span
                className="icon-btn is-disabled"
                role="img"
                aria-label="GitHub link not added yet"
                title="GitHub link coming soon"
              >
                <GithubIcon />
              </span>
            )}
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  )
}
