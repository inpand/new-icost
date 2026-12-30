import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function CEP() {
  return (
    <main id="cep" className="page">
      <Breadcrumb>
        <Link to="/certifications">Certifications</Link>
        <span> / </span>
        <span>CEP™ — Cost Engineering Practitioner</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">Level 2 · CEP™</span>
          <h1>Cost Engineering Practitioner</h1>
          <p>
            Develop technology-specific costing skills and practical models.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Certification Enquiry'}
            >
              Enquire about CEP™
            </ActionLink>
          </div>
        </div>
      </Banner>
      <div className="fact-strip">
        <div>
          <span>Certification</span>
          <strong>CEP™</strong>
        </div>
        <div>
          <span>Duration</span>
          <strong>90 days</strong>
        </div>
        <div>
          <span>Competency</span>
          <strong>Specialization &amp; practical application</strong>
        </div>
      </div>
      <section className="section ">
        <SectionHeading>
          <h2>Who should apply?</h2>
        </SectionHeading>
        <p>
          Practicing engineers looking to develop deeper competency in a
          selected technology.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Competency coverage</h2>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Specialization</h3>
            <p>
              Mechanical, Electronics or Electromechanical technology pathways.
            </p>
          </article>
          <article>
            <h3>Practical models</h3>
            <p>Commodity-specific cost models and process economics.</p>
          </article>
          <article>
            <h3>Technical review</h3>
            <p>Model validation, cost drivers and improvement opportunities.</p>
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
            <span>Build process-specific should-cost models.</span>
          </li>
          <li>
            <CheckIcon />
            <span>Review engineering inputs and validate assumptions.</span>
          </li>
          <li>
            <CheckIcon />
            <span>Present cost drivers confidently.</span>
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
