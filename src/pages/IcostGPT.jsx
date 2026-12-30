import {
  EducationIcon,
  CalculatorIcon,
  GearIcon,
  TargetIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function IcostGPT() {
  return (
    <main id="gpt" className="page">
      <Breadcrumb>
        <Link to="/ecosystem">iCost Ecosystem</Link>
        <span> / </span>
        <span>iCostGPT</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Conversational intelligence for cost engineering.</h1>
          <p>
            A specialized AI assistant initiative designed to support technical
            questions, professional learning and engineering problem-solving.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Ecosystem Enquiry'}
            >
              Ask about availability
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Designed for cost engineering professionals</h2>
        </SectionHeading>
        <div className="grid grid-3">
          <article className="card">
            <div className="icon">
              <GearIcon />
            </div>
            <h3>Technical guidance</h3>
            <p>
              Explore manufacturing processes and engineering methodologies.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <CalculatorIcon />
            </div>
            <h3>Cost engineering assistance</h3>
            <p>
              Support technical questions, model development and decision
              preparation.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <EducationIcon />
            </div>
            <h3>Professional learning</h3>
            <p>
              Use conversational assistance to strengthen understanding and
              practical skills.
            </p>
          </article>
        </div>
      </section>
      <aside className="notice">
        <div className="icon">
          <TargetIcon />
        </div>
        <div>
          <h3>Platform access</h3>
          <p>
            iCostGPT is a specialized conversational AI initiative. Live access
            information will be announced when available.
          </p>
        </div>
        <ActionLink
          to="/contact"
          variant="secondary"
          category={'Ecosystem Enquiry'}
        >
          Enquire about access
        </ActionLink>
      </aside>
      <section className="section ">
        <SectionHeading>
          <h2>Professional responsibility</h2>
        </SectionHeading>
        <p>
          Engineering outputs and AI-assisted suggestions must be reviewed by
          qualified professionals. Confidential customer data should only be
          used in authorized systems.
        </p>
      </section>
    </main>
  )
}
