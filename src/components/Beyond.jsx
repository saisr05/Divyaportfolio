import { BookOpen, Fish, Flower2, Quote, Trophy } from 'lucide-react'
import { beyond } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Window from './Window.jsx'

const icons = { sports: Trophy, fish: Fish, book: BookOpen, spirit: Flower2 }

export default function Beyond() {
  return (
    <section id="beyond" className="section">
      <div className="container">
        <SectionHeading
          index="07"
          eyebrow="Beyond the code"
          title="Finding peace off the clock"
          subtitle={beyond.intro}
        />

        <div className="beyond-grid">
          <Reveal className="beyond-visual">
            <Window title="~/life/peace.jpg" className="peace-window">
              <div className="peace-frame">
                <img src={beyond.image} alt="A calm lake at twilight with a glowing lotus, a full moon and an aurora sky" loading="lazy" />
                <span className="peace-shine" aria-hidden="true" />
              </div>
            </Window>
            <figure className="peace-quote glass-card">
              <Quote size={18} aria-hidden="true" />
              <blockquote>{beyond.quote}</blockquote>
            </figure>
          </Reveal>

          <div className="beyond-copy">
            <ul className="hobby-grid">
              {beyond.hobbies.map((hobby, i) => {
                const Icon = icons[hobby.icon]
                return (
                  <Reveal as="li" key={hobby.title} delay={0.08 * i} className="glass-card hobby-card">
                    <span className="icon-tile">
                      <Icon size={20} />
                    </span>
                    <h3>{hobby.title}</h3>
                    <p className="muted">{hobby.text}</p>
                  </Reveal>
                )
              })}
            </ul>

            <Reveal delay={0.2} className="values">
              <h3 className="mini-title">What I live by</h3>
              <ul className="badge-list">
                {beyond.values.map((value) => (
                  <li key={value} className="badge">
                    {value}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
