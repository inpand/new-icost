import { useState } from 'react'
import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
const ELECTROMECHANICAL_TRACKS = [
  {
    code: '01 · ELECTROMECHANICAL',
    title: 'Low-Voltage Wiring Harness',
    summary:
      'Wire cut length, terminals, crimping, connectors, assembly labor and continuity testing.',
    outcomes: [
      'Wire list interpretation, cut length & stripping allowances',
      'Terminal crimping, seals, connector housing & BOM costing',
      'Formboard taping, routing labor & 100% continuity testing',
    ],
  },
  {
    code: '02 · ELECTROMECHANICAL',
    title: 'High-Voltage Wiring Harness',
    summary:
      'HV cable, shielding, terminals, protection, specialized assembly and electrical validation.',
    outcomes: [
      'Shielded HV cable, orange conduit & thermal protection',
      'Ultrasonic welding, HVIL interlocks & sealed connectors',
      'Hipot, insulation resistance & specialized HV validation',
    ],
  },
  {
    code: '03 · ELECTROMECHANICAL',
    title: 'Electromechanical Assemblies',
    summary:
      'Cable assemblies, connectors, routing, fastening, inspection and system integration.',
    outcomes: [
      'Sub-assembly integration, brackets, grommets & fasteners',
      'Routing ergonomics, torque verification & mechanical fit',
      'End-of-line inspection & supplier quotation benchmarking',
    ],
  },
]

export default function Electromechanical() {
  const [groupOpen, setGroupOpen] = useState(false)
  const [openTracks, setOpenTracks] = useState({})

  const toggleTrack = (code) => {
    setOpenTracks((prev) => ({ ...prev, [code]: !prev[code] }))
  }

  return (
    <main id="electromechanical" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Electromechanical Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Electromechanical Cost Engineering</h1>
          <p>Understand and model the cost of electrical harnesses.</p>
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
                  <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                </svg>
              </span>
              <span className="mech-pill-tag">
                03 · ELECTROMECHANICAL PROCESS GROUP
              </span>
            </div>
            <h2>Wiring Harness &amp; Electrical Assemblies</h2>
            <p className="mech-group-desc">
              Estimate cable assemblies, terminals, connectors, processing,
              testing and integration costs.
            </p>
            <div className="mech-duration-chip">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="7.5" />
                <path d="M10 6v4.2l2.8 1.6" />
              </svg>
              <span>8–12 weeks</span>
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
                  <li>
                    Interpret wire lists, connectors and manufacturing
                    requirements.
                  </li>
                  <li>
                    Understand harness assembly routing and material
                    requirements.
                  </li>
                  <li>Develop practical harness cost models.</li>
                </ul>
              )}
            </div>

            <div className="mech-group-footer">
              <a href="#technical-curriculum" className="mech-explore-link">
                Explore electromechanical <ArrowIcon />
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

      <section id="technical-curriculum" className="section mech-curriculum-section">
        <div className="mech-curriculum-header">
          <span className="mech-pill-tag is-blue">02 · TECHNICAL CURRICULUM</span>
          <h2>Explore your area of specialization</h2>
          <p>
            Choose a learning pathway and expand each track to discover
            practical modules and outcomes.
          </p>
          <div className="mech-pathway-tabs" role="tablist" aria-label="Learning pathway">
            <span className="mech-pathway-tab is-active" role="tab" aria-selected="true">
              Electromechanical
            </span>
          </div>
        </div>

        <div className="mech-tracks-grid">
          {ELECTROMECHANICAL_TRACKS.map((track) => {
            const isOpen = !!openTracks[track.code]
            return (
              <article key={track.code} className="mech-track-card">
                <span className="mech-pill-tag">{track.code}</span>
                <h3>{track.title}</h3>
                <p>{track.summary}</p>
                <div className="mech-accordion">
                  <button
                    type="button"
                    className="mech-accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleTrack(track.code)}
                  >
                    <span>Explore curriculum &amp; outcomes</span>
                    <svg
                      viewBox="0 0 20 20"
                      className={isOpen ? 'is-open' : ''}
                      aria-hidden="true"
                    >
                      <path d="M5.5 7.5 10 12l4.5-4.5" />
                    </svg>
                  </button>
                  {isOpen && (
                    <ul className="mech-accordion-body">
                      {track.outcomes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <Link
                  to="/contact"
                  className="mech-track-link"
                  state={{ category: 'Program & Admission Enquiry' }}
                >
                  Request track details <ArrowIcon />
                </Link>
              </article>
            )
          })}
        </div>

        <p className="mech-curriculum-note">
          Confirm program scope, cohort availability and schedules before
          enrolment.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Qualification pathway</h2>
        </SectionHeading>
        <div className="inline-panel">
          <strong>CEA™ · CEP-EM™</strong>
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
