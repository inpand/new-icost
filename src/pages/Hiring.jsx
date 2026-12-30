import { ArrowIcon, TargetIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Hiring() {
  return (
    <main id="hiring" className="page">
      <Breadcrumb>
        <Link to="/corporate">Corporate Solutions</Link>
        <span> / </span>
        <span>Technical Hiring Support</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Evaluate technical candidates with confidence</h1>
          <p>
            Specialist assessment support aligned with the competencies required
            for each role.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Technical Hiring Support Enquiry'}
            >
              Request scope and pricing
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Solution coverage</h2>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Role and competency mapping</h3>
            <p>
              Define technical skills and responsibilities against the role
              requirements.
            </p>
          </article>
          <article>
            <h3>Technical resume screening</h3>
            <p>Review relevant candidate experience against agreed criteria.</p>
          </article>
          <article>
            <h3>Technical assessment and interview</h3>
            <p>
              Evaluate manufacturing knowledge, costing capability and
              problem-solving.
            </p>
          </article>
          <article>
            <h3>Candidate evaluation</h3>
            <p>Document role-relevant strengths, gaps and readiness.</p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Engagement deliverables</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>Role-specific competency criteria</span>
          </li>
          <li>
            <CheckIcon />
            <span>Structured technical evaluation</span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Candidate assessment reports and onboarding recommendations, where
              agreed
            </span>
          </li>
        </ul>
      </section>
      <aside className="notice">
        <div className="icon">
          <TargetIcon />
        </div>
        <div>
          <h3>Flexible engagement</h3>
          <p>
            Indicative duration: 2–6 weeks / customized. Scope, timeline and
            pricing are agreed with each organization.
          </p>
        </div>
      </aside>
      <section className="section ">
        <SectionHeading>
          <h2>Specialist assessment and talent discovery</h2>
        </SectionHeading>
        <p>
          Employers can use{' '}
          <Link to="/talent" className="link">
            iCost Talent Connect <ArrowIcon />
          </Link>{' '}
          to explore career and talent connections. Technical Hiring Support
          focuses on specialist candidate evaluation. Hiring decisions remain
          with the employer.
        </p>
      </section>
      <section className="action-band">
        <div>
          <h2>Request scope and pricing.</h2>
          <p>Tell us your requirements, team context and desired outcomes.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Technical Hiring Support Enquiry'}
          >
            Request a proposal
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
