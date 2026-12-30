import { TargetIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function CorporateTraining() {
  return (
    <main id="corporate-training" className="page">
      <Breadcrumb>
        <Link to="/corporate">Corporate Solutions</Link>
        <span> / </span>
        <span>Corporate Training</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Customized technical training</h1>
          <p>
            Develop focused technical capability in your engineering and
            commercial teams.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Corporate Training Enquiry'}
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
            <h3>Should-Costing &amp; Manufacturing</h3>
            <p>
              Technical costing methods and commodity-specific manufacturing
              knowledge.
            </p>
          </article>
          <article>
            <h3>Value Engineering</h3>
            <p>
              DFMA, design-to-cost, design-to-value and improvement
              methodologies.
            </p>
          </article>
          <article>
            <h3>Commercial Excellence</h3>
            <p>Fact-based negotiation and strategic cost management.</p>
          </article>
          <article>
            <h3>AI-Enabled Cost Engineering</h3>
            <p>
              Digital and AI-enabled capability development where appropriate.
            </p>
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
            <span>Customized curriculum and learning objectives</span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Practical exercises, workbooks and guided technical assignments
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Relevant learning assessments and feedback</span>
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
            Indicative duration: 1–5 days / customized. Scope, timeline and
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
            category={'Corporate Training Enquiry'}
          >
            Request a proposal
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
