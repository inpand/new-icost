import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function CEA() {
  return (
    <main id="cea" className="page">
      <Breadcrumb>
        <Link to="/certifications">Certifications</Link>
        <span> / </span>
        <span>CEA™ — Cost Engineering Associate</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">Level 1 · CEA™</span>
          <h1>Cost Engineering Associate</h1>
          <p>Build a common foundation in practical cost engineering.</p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Certification Enquiry'}
            >
              Enquire about CEA™
            </ActionLink>
          </div>
        </div>
      </Banner>
      <div className="fact-strip">
        <div>
          <span>Certification</span>
          <strong>CEA™</strong>
        </div>
        <div>
          <span>Duration</span>
          <strong>30–45 days</strong>
        </div>
        <div>
          <span>Competency</span>
          <strong>Foundation &amp; fundamentals</strong>
        </div>
      </div>
      <section className="section ">
        <SectionHeading>
          <h2>Who should apply?</h2>
        </SectionHeading>
        <p>
          Aspiring cost engineers and professionals seeking a common foundation
          across all specializations.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Competency coverage</h2>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Cost engineering foundations</h3>
            <p>
              Cost elements, bottom-up estimation and cost breakdown principles.
            </p>
          </article>
          <article>
            <h3>Manufacturing fundamentals</h3>
            <p>Material usage, manufacturing routes and process economics.</p>
          </article>
          <article>
            <h3>Practical modeling</h3>
            <p>Core calculation methods and technical assumptions.</p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Expected outcomes</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>
              Understand the fundamental principles of cost engineering.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Develop basic manufacturing cost models.</span>
          </li>
          <li>
            <CheckIcon />
            <span>Explain assumptions and major cost drivers.</span>
          </li>
        </ul>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Assessment</h2>
        </SectionHeading>
        <p>
          Applicable learning, assignments, practical models and assessments
          must be completed according to the academy’s qualification
          requirements. Confirm prerequisites and enrollment eligibility before
          joining.
        </p>
        <Link to="/certifications" className="link">
          Compare all qualifications <ArrowIcon />
        </Link>
      </section>
      <section className="action-band">
        <div>
          <h2>Request qualification details.</h2>
          <p>Discuss eligibility, curriculum, assessment and enrollment.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Certification Enquiry'}
          >
            Certification enquiry
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
