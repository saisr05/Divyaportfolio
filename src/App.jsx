import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import About from './components/About.jsx'
import BackToTop from './components/BackToTop.jsx'
import Beyond from './components/Beyond.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Resume from './components/Resume.jsx'
import Skills from './components/Skills.jsx'

// The chat widget (and its speech code) loads after the page is interactive.
const Chatbot = lazy(() => import('./components/Chatbot.jsx'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Beyond />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
    </MotionConfig>
  )
}
