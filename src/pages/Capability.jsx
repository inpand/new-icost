import { TargetIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Capability() {
  return (
    <main id="capability" className="page">
      <Breadcrumb>
        <Link to="/corporate">Corporate Solutions</Link>
        <span> / </span>
        <span>Capability Development</span>
      </Breadcrumb>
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
      <section className="section ">
        <SectionHeading>
          <h2>Solution coverage</h2>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Competency assessment</h3>
            <p>
              Identify skill gaps and organizational development priorities.
            </p>
          </article>
          <article>
            <h3>Methodology standardization</h3>
            <p>
              Develop consistent modeling practices, templates and review
              methods.
            </p>
          </article>
          <article>
            <h3>Capability roadmap</h3>
            <p>Define roles, competencies and staged development priorities.</p>
          </article>
          <article>
            <h3>Implementation support</h3>
            <p>
              Apply agreed methods to relevant products and engineering
              applications.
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
            <span>Competency baseline and development roadmap</span>
          </li>
          <li>
            <CheckIcon />
            <span>Agreed methodology and process standards</span>
          </li>
          <li>
            <CheckIcon />
            <span>Progress reviews and sustainability recommendations</span>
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
