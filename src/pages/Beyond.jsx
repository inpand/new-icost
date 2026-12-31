import { useState } from 'react'
import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
const MENTORSHIP_TAGS = [
  'Leadership',
  'Communication',
  'Negotiation',
  'Interview Mastery',
  'Business Understanding',
  'Personal Brand',
]

const FOCUS_CARDS = [
  {
    code: '01 · FOCUS',
    title: 'Executive Communication',
    summary:
      'Present technical analysis with clarity, confidence and commercial relevance.',
    icon: 'chat',
  },
  {
    code: '02 · FOCUS',
    title: 'Interview & Career',
    summary:
      'Resume, LinkedIn branding, mock interviews and role-transition strategy.',
    icon: 'briefcase',
  },
  {
    code: '03 · FOCUS',
    title: 'Negotiation & Influence',
    summary:
      'Move from analysis to commercial impact and stakeholder alignment.',
    icon: 'scale',
  },
  {
    code: '04 · FOCUS',
    title: 'Business Understanding',
    summary:
      'Finance fundamentals, profitability, commercial awareness, strategy and value creation.',
    icon: 'trend',
  },
  {
    code: '05 · FOCUS',
    title: 'Personal Branding',
    summary:
      'Professional identity, networking, industry visibility and individual development planning.',
    icon: 'person',
  },
  {
    code: '06 · FOCUS',
    title: 'Leadership Development',
    summary:
      'Team leadership, accountability, decision-making and cross-functional collaboration.',
    icon: 'target',
  },
]

function FocusIcon({ type }) {
  if (type === 'chat') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      </svg>
    )
  }
  if (type === 'briefcase') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </svg>
    )
  }
  if (type === 'scale') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v18M5 7h14M5 7l-2.5 6h5L5 7Zm14 0-2.5 6h5L19 7ZM8 21h8" />
      </svg>
    )
  }
  if (type === 'trend') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
      </svg>
    )
  }
  if (type === 'person') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5M17 11l2 2 3-3" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  )
}

export default function Beyond() {
  const [groupOpen, setGroupOpen] = useState(false)

  return (
    <main id="beyond" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Beyond Technical</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Beyond Technical</h1>
          <p>
            Strengthen the professional skills that extend engineering impact.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Program & Admission Enquiry'}
            >
              Request program details
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section mech-overview-section">
        <article className="mech-group-card">
          <div className="mech-group-left">
            <div className="mech-group-top">
              <span className="mech-group-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="9" r="5" />
                  <path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5" />
                </svg>
              </span>
              <span className="mech-pill-tag">06 · CAREER MENTORSHIP</span>
            </div>
            <h2>Beyond Technical</h2>
            <p className="mech-group-desc">
              Advanced career and leadership mentorship: resume development,
              LinkedIn branding, interview preparation, communication, influence,
              negotiation and leadership.
            </p>
            <div className="mech-duration-chip">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="7.5" />
                <path d="M10 6v4.2l2.8 1.6" />
              </svg>
              <span>Up to 4 months</span>
            </div>
          </div>

          <div className="mech-group-right">
            <div className="mech-accordion">
              <button
                type="button"
                className="mech-accordion-trigger"
                aria-expanded={groupOpen}
                onClick={() => setGroupOpen((prev) => !prev)}
              >
                <span>What you receive &amp; learning outcome</span>
                <svg
                  viewBox="0 0 20 20"
                  className={groupOpen ? 'is-open' : ''}
                  aria-hidden="true"
                >
                  <path d="M5.5 7.5 10 12l4.5-4.5" />
                </svg>
              </button>
              {groupOpen && (
                <ul className="mech-accordion-body">
                  <li>Communicate technical findings with clarity.</li>
                  <li>
                    Prepare evidence-led negotiations and cost improvement
                    recommendations.
                  </li>
                  <li>Develop strategic judgment and professional confidence.</li>
                </ul>
              )}
            </div>

            <div className="mech-group-footer">
              <a href="#career-mentorship" className="mech-explore-link">
                Explore mentorship <ArrowIcon />
              </a>
              <ActionLink
                to="/contact"
                variant="mech-primary-btn"
                category={'Program & Admission Enquiry'}
              >
                Request syllabus &amp; fees
              </ActionLink>
            </div>
          </div>
        </article>
      </section>

      <section id="career-mentorship" className="section mech-curriculum-section">
        <div className="mech-curriculum-header">
          <span className="mech-pill-tag is-blue">03 · BEYOND TECHNICAL</span>
          <h2>Career Transformation Mentorship</h2>
          <p>
            Develop the professional and business capabilities that complement
            technical expertise.
          </p>
        </div>

        <div className="beyond-mentorship-layout">
          <aside className="beyond-feature-card">
            <span className="beyond-feature-badge">
              ADVANCED CAREER MENTORSHIP
            </span>
            <h3>Become a confident business-facing professional</h3>
            <p>
              Up to four months of structured career and leadership mentorship,
              connecting technical capability with commercial impact.
            </p>
            <div className="beyond-tag-cloud">
              {MENTORSHIP_TAGS.map((tag) => (
                <span key={tag} className="beyond-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            <ActionLink
              to="/contact"
              variant="beyond-explore-btn"
              category={'Program & Admission Enquiry'}
            >
              EXPLORE MENTORSHIP
            </ActionLink>
          </aside>

          <div className="beyond-focus-grid">
            {FOCUS_CARDS.map((card) => (
              <article key={card.code} className="beyond-focus-card">
                <div className="beyond-focus-top">
                  <span className="beyond-focus-icon">
                    <FocusIcon type={card.icon} />
                  </span>
                  <span className="mech-pill-tag">{card.code}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Qualification pathway</h2>
        </SectionHeading>
        <div className="inline-panel">
          <strong>Beyond Technical mentorship · CEE™ as applicable</strong>
          <Link to="/certifications" className="link">
            View qualifications <ArrowIcon />
          </Link>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Discuss your learning objectives.</h2>
          <p>
            Request the curriculum, eligibility criteria, duration and
            enrollment details.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Program & Admission Enquiry'}
          >
            Program enquiry
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
