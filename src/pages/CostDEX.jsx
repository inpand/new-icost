import {
  CalculatorIcon,
  GearIcon,
  TargetIcon,
  CheckIcon,
  TableIcon,
  DocumentIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function CostDEX() {
  return (
    <main id="costdex" className="page">
      <Breadcrumb>
        <Link to="/services">Services</Link>
        <span> / </span>
        <span>CostDEX</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">CostDEX</span>
          <h1>Professional should-costing services.</h1>
          <p>
            Cost Digital Engineering Exchange — technical cost analysis
            supporting sourcing, engineering and commercial decisions.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'CostDEX Enquiry'}
            >
              Request a quote
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>CostDEX services</h2>
        </SectionHeading>
        <div className="grid grid-3">
          <article className="card">
            <div className="icon">
              <CalculatorIcon />
            </div>
            <h3>Should-Cost Modeling</h3>
            <p>
              Independent bottom-up cost models based on engineering and
              manufacturing inputs.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <TableIcon />
            </div>
            <h3>Cost Breakdown Analysis</h3>
            <p>
              Structured visibility into material, process and other agreed cost
              elements.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <DocumentIcon />
            </div>
            <h3>Supplier Quotation Analysis</h3>
            <p>
              Review quoted costs against a technical baseline and agreed
              assumptions.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <TargetIcon />
            </div>
            <h3>Cost Benchmarking</h3>
            <p>
              Comparable manufacturing and cost-driver analysis for sourcing
              decisions.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <GearIcon />
            </div>
            <h3>Manufacturing Process Costing</h3>
            <p>
              Analyze process routes, equipment and manufacturing requirements.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <CheckIcon />
            </div>
            <h3>Cost Model Validation</h3>
            <p>
              Review assumptions, identify discrepancies and support
              cost-improvement decisions.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>How we engage</h2>
        </SectionHeading>
        <div className="process">
          <article>
            <span>01</span>
            <h3>Understand the requirement</h3>
            <p>
              Clarify the commodity, business objective and required
              deliverables.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Agree scope and confidentiality</h3>
            <p>
              Confirm technical inputs, confidentiality arrangements and
              proposal.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Develop and review</h3>
            <p>
              Build the model or analysis, review assumptions and deliver the
              agreed output.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>What customers receive</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>
              Structured cost model or analysis aligned with the agreed scope
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Transparent calculation backup, assumptions and cost drivers
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Cost breakdown and relevant benchmarking or quotation-review
              findings
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Management summary and recommendations where included</span>
          </li>
        </ul>
      </section>
      <section className="action-band">
        <div>
          <h2>Request professional should-costing support.</h2>
          <p>
            Describe the requirement without sharing confidential drawings or
            proprietary information before an agreement is in place.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'CostDEX Enquiry'}
          >
            Request a quote
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
