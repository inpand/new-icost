import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import sections from './faq.json'
import '../styles/faq.css'

const pillars = [
  [2, 'Learn', 'Programs', 'blue', 'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8'],
  [5, 'Validate', 'Certifications', 'violet', 'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M8 15l-1 7 5-3 5 3-1-7'],
  [8, 'Transform', 'Corporate', 'teal', 'M4 22V3h12v19z M16 10h5v12h-5 M8 8h4 M8 12h4 M8 16h4'],
  [9, 'Explore', 'Knowledge Hub', 'amber', 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
]

const count = groups => groups.reduce((sum, group) => sum + group.questions.length, 0)
const total = count(sections)

export default function FAQ() {
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const results = useRef(null)
  const words = query.trim().toLowerCase().split(/\s+/)
  const groups = (selected ? [selected] : sections).map(({ title, questions }) => ({
    title,
    questions: questions.filter(({ id, question, answer }) => {
      const text = [id, title, question, answer].join(' ').toLowerCase()
      return words.every(word => text.includes(word))
    }),
  })).filter(group => group.questions.length)

  function filter(group, text = query) {
    setSelected(group)
    setQuery(text)
    results.current.scrollTop = 0
  }

  function collapseAll() {
    results.current.querySelectorAll('details[open]').forEach(item => {
      item.open = false
    })
  }

  return (
    <main id="faq" className="faq-centre">
      <section className="faq-intro">
        <div className="faq-wrap">
          <strong><span className="brand-initial">i</span>Cost Academy - Help Centre</strong>
          <h1>Your questions. <span>Clear answers.</span></h1>
          <p>Explore our professional learning, certification, corporate solutions and knowledge resources.</p>
          <div>
            <a href="#faq-search">Browse FAQs</a>
            <Link to="/contact">Contact us →</Link>
          </div>
        </div>
      </section>
      <section className="faq-centre-search-section" id="faq-search" aria-label="Search frequently asked questions">
        <div className="faq-wrap">
          <div className="faq-centre-search">
            <svg className="faq-centre-search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>
            </svg>
            <input type="search" aria-label="Search FAQs" value={query}
              placeholder="Search programs, eligibility, certification, corporate training…"
              onChange={event => filter(selected, event.target.value)} />
            <button className="faq-centre-button" onClick={() => filter(null, '')}>Reset</button>
          </div>
          <div className="faq-centre-metrics">
            <span><strong>{total}</strong> Questions</span>
            <span><strong>{sections.length}</strong> Categories</span>
            <span><strong>{pillars.length}</strong> Business pillars</span>
          </div>
        </div>
      </section>
      <div className="faq-wrap">
        <div className="faq-centre-pillars">
          {pillars.map(([index, label, title, theme, path]) => (
            <a key={title} href="#faq-results" data-theme={theme}
              data-selected={selected === sections[index]} onClick={() => filter(sections[index], '')}>
              <span className="faq-centre-pillar-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path}/></svg>
              </span>
              <span className="faq-centre-pillar-arrow" aria-hidden="true">→</span>
              <span className="faq-centre-pillar-text"><small>{label}</small>{title}</span>
            </a>
          ))}
        </div>
        <div className="faq-centre-layout">
          <aside className="faq-centre-filters" aria-label="FAQ categories">
            <button aria-pressed={!selected} onClick={() => filter(null)}>
              All categories <span>{total}</span>
            </button>
            {sections.map(group => (
              <button key={group.title} aria-pressed={selected === group} onClick={() => filter(group)}>
                {group.title} <span>{group.questions.length}</span>
              </button>
            ))}
          </aside>
          <div id="faq-results" ref={results} role="region" aria-label="FAQ results" tabIndex={0}>
            <div className="faq-centre-toolbar">
              <strong aria-live="polite">{count(groups)} of {total} questions</strong>
              <button onClick={collapseAll}>Collapse all</button>
            </div>
            <p className="faq-centre-note">
              Confirm current schedules and availability with the Academy. For course fees and commercial details,{' '}
              <Link to="/contact">contact our team directly.</Link>
            </p>
            {!groups.length && <p className="faq-centre-note">No matching questions. Try another keyword or reset the filters.</p>}
            {groups.map(({ title, questions }) => (
              <section className="faq-centre-group" key={title}>
                <div className="faq-centre-group-heading">
                  <h2>{title}</h2>
                  <span>{questions.length} {questions.length === 1 ? 'question' : 'questions'}</span>
                </div>
                {questions.map(({ id, question, answer, to }) => (
                  <details key={id} id={id}>
                    <summary>
                      <span className="faq-centre-code">{id}</span>
                      <span>{question}</span>
                    </summary>
                    <div className="faq-centre-answer">
                      <p>{answer}</p>
                      <Link to={to}>Related website page →</Link>
                    </div>
                  </details>
                ))}
              </section>
            ))}
            <section className="faq-centre-support">
              <h2>Still have a question?</h2>
              <p>Connect with our team for program guidance, certification enquiries or a customized corporate proposal.</p>
              <div className="faq-centre-support-actions">
                <Link className="faq-centre-button" to="/contact">Contact iCost Academy →</Link>
                <a href="mailto:support@icostacademy.com">Email us</a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
