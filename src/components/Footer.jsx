import { links, profile } from '../data/portfolio.js'
import { GithubIcon, LinkedinIcon } from './icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="footer-socials">
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn icon-btn--sm"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <LinkedinIcon size={16} />
          </a>
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn icon-btn--sm"
              aria-label="GitHub (opens in a new tab)"
            >
              <GithubIcon size={16} />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
