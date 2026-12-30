import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function CEE() {
  return (
    <main id="cee" className="page">
      <Breadcrumb>
        <Link to="/certifications">Certifications</Link>
        <span> / </span>
        <span>CEE™ — Cost Engineering Expert</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">Level 3 · CEE™</span>
          <h1>Cost Engineering Expert</h1>
          <p>Advance into technical expertise and strategic application.</p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Certification Enquiry'}
            >
              Enquire about CEE™
            </ActionLink>
          </div>
        </div>
      </Banner>
      <div className="fact-strip">
        <div>
          <span>Certification</span>
          <strong>CEE™</strong>
        </div>
        <div>
          <span>Duration</span>
          <strong>6 months</strong>
        </div>
        <div>
          <span>Competency</span>
          <strong>Expertise &amp; strategic application</strong>
        </div>
      </div>
      <section className="section ">
        <SectionHeading>
          <h2>Who should apply?</h2>
        </SectionHeading>
        <p>
          Experienced professionals ready for advanced technical and strategic
          work. Currently defined for the Mechanical pathway.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Competency coverage</h2>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Advanced technical capability</h3>
            <p>Complex cost models, manufacturing routing and validation.</p>
          </article>
          <article>
            <h3>Value engineering</h3>
            <p>DFMA, design-to-cost, design-to-value and value improvement.</p>
          </article>
          <article>
            <h3>Beyond Technical</h3>
            <p>
              Strategic cost management, communication and stakeholder
              leadership.
            </p>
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
              Evaluate complex engineering and cost improvement opportunities.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Connect cost engineering outcomes to business objectives.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Develop advanced technical and professional judgment.</span>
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
