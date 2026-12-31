import { TargetIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import { OfferCard } from '../components/CorporateOffer'
import '../styles/capability.css'
import ActionLink from '../components/ActionLink'

const capability = {
  code: 'C02',
  label: 'C02 \u00b7 Corporate Service',
  status: 'By enquiry',
  title: 'Cost Engineering Capability Development',
  description: 'Baseline assessment, function development, structured technical learning and progress checkpoints.',
  duration: '3\u20136 months',
  detailLabel: 'Deliverables',
  detail: 'Competency matrix, development roadmap and agreed methodology standards.',
  outcome: 'Stronger internal costing capability.',
  note: 'Proposed indicative rate \u00b7 Request quote',
}

const levels = [
  {
    code: 'CEA',
    title: 'Cost Engineering Associate',
    skills: ['Learn', 'Understand', 'Calculate'],
    description: 'Build core cost engineering knowledge and practical cost modeling skills common to all pathways.',
    duration: '30-Day',
    path: '/cea',
  },
  {
    code: 'CEP',
    title: 'Cost Engineering Practitioner',
    skills: ['Apply', 'Develop', 'Validate'],
    description: 'Apply technology-specific expertise in Mechanical, Electronics or Electromechanical cost engineering.',
    duration: '90-Day',
    path: '/cep',
  },
  {
    code: 'CEE',
    title: 'Cost Engineering Expert',
    skills: ['Optimize', 'Innovate', 'Lead'],
    description: 'Develop advanced technical, business and strategic cost engineering skills for the Mechanical pathway.',
    duration: '6-Month',
    path: '/cee',
  },
]

export default function Capability() {
  return (
    <main id="capability" className="page">
      <Breadcrumb>
        <Link to="/corporate">Corporate Solutions</Link>
        <span> / </span>
        <span>Capability Development</span>
      </Breadcrumb>
      <div className="training-intro">
        <Banner>
          <div className="page-intro">
            <h1>Develop sustainable organizational capability</h1>
            <p>
              A structured approach to strengthening your internal cost
              engineering function.
            </p>
            <div className="actions">
              <ActionLink
                to="/contact"
                variant="primary"
                category={'Capability Development Enquiry'}
              >
                Request scope and pricing
              </ActionLink>
            </div>
          </div>
        </Banner>
        <div className="training-service">
          <OfferCard offer={capability} category="Capability Development Enquiry" />
        </div>
      </div>
      <section className="training-block competency" aria-labelledby="competency-heading">
        <header>
          <span>02 &middot; Competency Framework</span>
          <h2 id="competency-heading">Build Competency.<br />Progress with Confidence.</h2>
          <p>
            Levels reflect competency, not years of experience. Professionals at any
            career stage can begin with CEA&trade; and progress step by step.
          </p>
        </header>
        <ol className="competency-levels">
          {levels.map((level, index) => (
            <li key={level.code}>
              <Link to={level.path}>
                <div className="competency-card">
                  <span className="competency-number">L{index + 1}</span>
                  <h3>{level.code}&trade; &mdash; {level.title}</h3>
                  <div className="competency-skills">
                    {level.skills.map(skill => <span key={skill}>{skill}</span>)}
                  </div>
                  <p>{level.description}</p>
                </div>
                <strong>{level.code}&trade;</strong>
                <small>{level.duration} Pathway &bull; Active</small>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <aside className="notice">
        <div className="icon">
          <TargetIcon />
        </div>
        <div>
          <h3>Flexible engagement</h3>
          <p>
            Indicative duration: 3–6 months / customized. Scope, timeline and
            pricing are agreed with each organization.
          </p>
        </div>
      </aside>
      <section className="action-band">
        <div>
          <h2>Request scope and pricing.</h2>
          <p>Tell us your requirements, team context and desired outcomes.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Capability Development Enquiry'}
          >
            Request a proposal
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
