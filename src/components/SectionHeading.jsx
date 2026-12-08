import Reveal from './Reveal.jsx'

export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <Reveal className="section-heading">
      <span className="section-eyebrow">
        <span className="section-index">{index}</span>
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  )
}
