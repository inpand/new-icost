import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ActionLink from '../components/ActionLink'
import sections from './faq.json'

const total = sections.reduce((sum, group) => sum + group.questions.length, 0)

export default function FAQ() {
  const [selected, setSelected] = useState(null)
  const results = useRef(null)
  const groups = selected ? [selected] : sections

  function choose(group) {
    setSelected(group)
    results.current.scrollTop = 0
  }

  function collapseAll() {
    results.current.querySelectorAll('details[open]').forEach(item => {
      item.open = false
    })
  }

  return (
    <main id="faq" className="page">
      <Breadcrumb>
        <span>FAQ</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Frequently asked questions</h1>
          <p>
            Find answers to common questions about programs, certifications,
            corporate services and membership.
          </p>
        </div>
      </Banner>
      <div className="section faq-browser">
        <aside className="faq-categories" aria-label="FAQ categories">
          <button aria-pressed={!selected} onClick={() => choose(null)}>
            All categories <span>{total}</span>
          </button>
          {sections.map(group => (
            <button key={group.title} aria-pressed={selected === group} onClick={() => choose(group)}>
              {group.title} <span>{group.questions.length}</span>
            </button>
          ))}
        </aside>
        <div className="faq-results" ref={results} role="region" aria-label="FAQ results" tabIndex={0}>
          {/* <div className="faq-toolbar">
            <strong aria-live="polite">{selected?.questions.length ?? total} of {total} questions</strong>
            <button onClick={collapseAll}>Collapse all</button>
          </div> */}
          {/* <p className="faq-note">
            Confirm current schedules and availability with the Academy. For course fees and commercial details,{' '}
            <Link to="/contact">contact our team directly.</Link>
          </p> */}
          {groups.map(({ title, questions }) => (
            <section className="faq-list" key={title}>
              <div className="faq-heading">
                <h2>{title}</h2>
                <span>{questions.length} questions</span>
              </div>
              {questions.map(({ id, question, answer }) => (
                <details key={id}>
                  <summary>
                    <span className="faq-code">{id}</span>
                    {question}
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </div>
      <section className="action-band">
        <div>
          <h2>Need further information?</h2>
          <p>Contact the academy with your specific requirements.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'General Enquiry'}
          >
            Contact us
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
