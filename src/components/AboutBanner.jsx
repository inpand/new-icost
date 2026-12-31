import { useEffect, useState } from 'react'
import slides from '../pages/aboutSlides.json'
import '../styles/aboutBanner.css'

const stats = [
  ['20+', 'Founder Industry', 'Experience', 'M2 8l10-5 10 5-10 5z M6 10v6q6 5 12 0v-6 M22 8v9'],
  ['10+', 'Mechanical Mentorship', 'Batches Launched', 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5'],
  ['4+', 'PCB & PCBA', 'Mentorship Batches', 'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3'],
  ['100%', 'Industry-Led', 'Mentorship', 'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M8 15l-1 7 5-3 5 3-1-7'],
]

export default function AboutBanner() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = slides[index]

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 6000)
    return () => clearTimeout(timer)
  }, [index, paused])

  return (
    <section className="about-banner" aria-label="About iCost Academy"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={event => setPaused(event.currentTarget.contains(document.activeElement))}
      onFocus={() => setPaused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}>
      <div className="about-banner-inner">
        <div className="about-banner-copy">
          <strong>{slide.eyebrow}</strong>
          <h1 key={slide.id}>{slide.headline}</h1>
          <p>{slide.description}</p>
          {slide.primaryCta && (
            <div className="about-banner-links">
              <a href={slide.primaryCta.href}>{slide.primaryCta.text}</a>
            </div>
          )}
          <div className="about-banner-dots">
            {slides.map((item, i) => (
              <button key={item.id} aria-label={item.indicatorTitle}
                aria-pressed={index === i} onClick={() => setIndex(i)} />
            ))}
          </div>
        </div>
        {slide.graphic && (
          <div className="about-hero-graphic">
            <img src={slide.graphic} alt="The iCost Value Creation Model" width="1165" height="945" fetchPriority="high" />
            <ol className="about-graphic-descriptions">
              {slide.graphicDescriptions.map(text => <li key={text}>{text}</li>)}
            </ol>
          </div>
        )}
        {slide.image && <img className="about-banner-photo" src={slide.image} alt="" />}
      </div>
      <ul className="about-banner-stats" aria-label="Academy key metrics">
        {stats.map(([value, label, detail, path]) => (
          <li key={label}>
            <strong>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={path} /></svg>
              {value}
            </strong>
            {label}<br />{detail}
          </li>
        ))}
      </ul>
    </section>
  )
}
