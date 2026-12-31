import { useState } from 'react'
import { ArrowIcon, GearIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
const COMMODITY_TRACKS = [
  {
    code: '01 · MECHANICAL',
    title: 'Sheet Metal & Stamping',
    summary:
      'Blank development, material utilization, tooling, press tonnage, cycle time and finishing.',
    outcomes: [
      'Flat-pattern blank calculation, nesting & scrap utilization',
      'Progressive, compound & transfer die tooling cost drivers',
      'Press tonnage selection, stroke rate & secondary finishing',
    ],
  },
  {
    code: '02 · MECHANICAL',
    title: 'Machining',
    summary:
      'Turning, milling, drilling, cutting parameters, cycle time, machine-hour rate and tooling.',
    outcomes: [
      'Operation sequencing, setup time & fixture estimation',
      'Cutting speed, feed, depth of cut & cycle-time modeling',
      'CNC / conventional machine-hour rate & tool wear costing',
    ],
  },
  {
    code: '03 · MECHANICAL',
    title: 'Casting',
    summary:
      'Pattern, melting, yield, molding, core making, fettling, heat treatment and inspection.',
    outcomes: [
      'Sand casting & high-pressure die casting route selection',
      'Melt loss, gating/riser yield & core-making cost drivers',
      'Shot blasting, fettling, heat treatment & NDT inspection',
    ],
  },
  {
    code: '04 · MECHANICAL',
    title: 'Forging',
    summary:
      'Billet weight, heating, forging equipment, die life, flash, trimming and finishing.',
    outcomes: [
      'Gross billet weight, flash allowance & material recovery',
      'Hammer vs. mechanical/hydraulic press selection & heating',
      'Die sinking, die life amortization, trimming & coining',
    ],
  },
  {
    code: '05 · MECHANICAL',
    title: 'Plastics & Injection Molding',
    summary:
      'Resin, shot weight, runner loss, mold cycle, press rate, tooling and secondary operations.',
    outcomes: [
      'Polymer resin pricing, shot weight & runner/sprue loss',
      'Cavity count, clamping tonnage & cooling cycle estimation',
      'Multi-cavity mold tooling cost & secondary assembly',
    ],
  },
  {
    code: '06 · MECHANICAL',
    title: 'Welding & Fabrication',
    summary:
      'Cutting, preparation, weld length, deposition rate, consumables, labor and inspection.',
    outcomes: [
      'Plate/tube cutting, edge prep & fit-up time calculation',
      'MIG/TIG/spot weld length, wire/gas deposition & labor rate',
      'Jigging, distortion control & weld quality inspection',
    ],
  },
]

export default function Mechanical() {
  const [groupOpen, setGroupOpen] = useState(false)
  const [openTracks, setOpenTracks] = useState({})

  const toggleTrack = (code) => {
    setOpenTracks((prev) => ({ ...prev, [code]: !prev[code] }))
  }

  return (
    <main id="mechanical" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Mechanical Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Mechanical Cost Engineering</h1>
          <p>
            Develop commodity-specific manufacturing and should-costing
            expertise.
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
                <GearIcon />
              </span>
              <span className="mech-pill-tag">01 · MECHANICAL PROCESS GROUP</span>
            </div>
            <h2>Six Manufacturing Commodities</h2>
            <p className="mech-group-desc">
              Process-based should-costing from raw material input to finished
              part.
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
                  <li>
                    Interpret technical drawings and manufacturing requirements.
                  </li>
                  <li>
                    Understand process routes, equipment selection and cost
                    drivers across all six commodities.
                  </li>
                  <li>
                    Develop and validate bottom-up should-cost models from raw
                    material to finished part.
                  </li>
                </ul>
              )}
            </div>

            <div className="mech-group-footer">
              <a href="#technical-curriculum" className="mech-explore-link">
                Explore six commodities <ArrowIcon />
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
              Mechanical
            </span>
          </div>
        </div>

        <div className="mech-tracks-grid">
          {COMMODITY_TRACKS.map((track) => {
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
          <strong>CEA™ · CEP-ME™ · CEE™ (where applicable)</strong>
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
