import { useState } from 'react'
import { ArrowIcon, ChipIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
const ELECTRONICS_TRACKS = [
  {
    code: '01 · ELECTRONICS',
    title: 'PCB Fabrication',
    summary:
      'Layer count, board area, stack-up, drilling, plating, surface finish, testing and yield.',
    outcomes: [
      'Stack-up selection, copper weight & laminate material cost',
      'Panel utilization, via/drilling density & plating processes',
      'Surface finish (ENIG, HASL, OSP), e-test & yield modeling',
    ],
  },
  {
    code: '02 · ELECTRONICS',
    title: 'PCBA Assembly',
    summary:
      'BOM, component sourcing, SMT placement, soldering, THT, inspection and test.',
    outcomes: [
      'Electronic BOM scrubbing, attrition & component sourcing',
      'SMT placement time, stencil/reflow & wave/selective THT',
      'AOI, X-ray, ICT/functional testing & box-build labor',
    ],
  },
  {
    code: '03 · ELECTRONICS',
    title: 'Electronics Cost Optimization',
    summary:
      'Component alternatives, panelization, manufacturing yield, sourcing and quotation analysis.',
    outcomes: [
      'Alternate component qualification & BOM should-costing',
      'Panelization optimization to minimize board scrap',
      'Supplier quotation breakdown & fact-based negotiation',
    ],
  },
]

export default function Electronics() {
  const [groupOpen, setGroupOpen] = useState(false)
  const [openTracks, setOpenTracks] = useState({})

  const toggleTrack = (code) => {
    setOpenTracks((prev) => ({ ...prev, [code]: !prev[code] }))
  }

  return (
    <main id="electronics" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Electronics Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Electronics Cost Engineering</h1>
          <p>Develop practical expertise in PCB and PCBA costing.</p>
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
                <ChipIcon />
              </span>
              <span className="mech-pill-tag">02 · ELECTRONICS PROCESS GROUP</span>
            </div>
            <h2>PCB &amp; PCBA</h2>
            <p className="mech-group-desc">
              Electronics manufacturing cost engineering, materials, assembly
              and supplier quotation analysis.
            </p>
            <div className="mech-duration-chip">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="7.5" />
                <path d="M10 6v4.2l2.8 1.6" />
              </svg>
              <span>4 months</span>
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
                  <li>Interpret electronic BOM and board specifications.</li>
                  <li>
                    Understand fabrication and assembly process requirements.
                  </li>
                  <li>Develop structured cost models for electronics.</li>
                </ul>
              )}
            </div>

            <div className="mech-group-footer">
              <a href="#technical-curriculum" className="mech-explore-link">
                Explore electronics <ArrowIcon />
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
              Electronics
            </span>
          </div>
        </div>

        <div className="mech-tracks-grid">
          {ELECTRONICS_TRACKS.map((track) => {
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
          <strong>CEA™ · CEP-EL™</strong>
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
