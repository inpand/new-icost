import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Electromechanical() {
  return (
    <main id="electromechanical" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Electromechanical Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Electromechanical Cost Engineering</h1>
          <p>Understand and model the cost of electrical harnesses.</p>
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
      <section className="section ">
        <SectionHeading>
          <h2>Program coverage</h2>
          <p>Low- and high-voltage wiring harnesses.</p>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>LV Wiring Harness</h3>
            <p>
              Wire, terminals, connectors, crimping, assembly and continuity
              testing.
            </p>
          </article>
          <article>
            <h3>HV Wiring Harness</h3>
            <p>
              High-voltage cable, shielding, connectors, insulation, termination
              and testing.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who should join?</h2>
        </SectionHeading>
        <p>
          Electrical, automotive, electromechanical, sourcing and cost
          engineering professionals.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>What you will develop</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>
              Interpret wire lists, connectors and manufacturing requirements.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Understand harness assembly routing and material requirements.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Develop practical harness cost models.</span>
          </li>
        </ul>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Qualification pathway</h2>
        </SectionHeading>
        <div className="inline-panel">
          <strong>CEA™ · CEP-EM™</strong>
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
