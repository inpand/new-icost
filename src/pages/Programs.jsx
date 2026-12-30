import {
  ArrowIcon,
  EducationIcon,
  GearIcon,
  CardArrowIcon,
  ChipIcon,
  WorkflowIcon,
  ProfessionalIcon,
  BrainIcon,
  CheckIcon,
  PartnershipIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Programs() {
  return (
    <main id="programs" className="page">
      <Breadcrumb>
        <Link to="/services">Services</Link>
        <span> / </span>
        <span>Programs</span>
      </Breadcrumb>
      <Banner withImage>
        <div className="page-intro">
          <h1>Industry-focused learning programs.</h1>
          <p>
            Technical, strategic and AI-enabled learning for aspiring and
            experienced cost engineering professionals.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Program & Admission Enquiry'}
            >
              Find the right program
            </ActionLink>
          </div>
        </div>
        <div className="photograph ">
          <img
            src="/v72/products.png"
            alt="Industry-focused learning programs. — illustrative industrial photography"
            width="1536"
            height="1024"
          />
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Learning pathways</h2>
          <p>
            Choose a technical specialization or develop broader professional
            and AI-enabled capabilities.
          </p>
        </SectionHeading>
        <div className="specialization-list">
          <Link to="/mechanical" className="specialization">
            <div className="icon">
              <GearIcon />
            </div>
            <div>
              <h3>Mechanical Cost Engineering</h3>
              <p>Should-costing across six manufacturing commodity groups.</p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/electronics" className="specialization">
            <div className="icon">
              <ChipIcon />
            </div>
            <div>
              <h3>Electronics Cost Engineering</h3>
              <p>
                PCB fabrication, electronic components and assembly costing.
              </p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/electromechanical" className="specialization">
            <div className="icon">
              <WorkflowIcon />
            </div>
            <div>
              <h3>Electromechanical Cost Engineering</h3>
              <p>Low- and high-voltage wiring harness cost engineering.</p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/beyond" className="specialization">
            <div className="icon">
              <ProfessionalIcon />
            </div>
            <div>
              <h3>Beyond Technical</h3>
              <p>
                Strategic cost management, negotiation and professional
                effectiveness.
              </p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/aice" className="specialization">
            <div className="icon">
              <BrainIcon />
            </div>
            <div>
              <h3>AICE™</h3>
              <p>AI-Enabled Cost Engineering · 12-month mentorship.</p>
            </div>
            <CardArrowIcon />
          </Link>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who should join?</h2>
        </SectionHeading>
        <div className="grid grid-3">
          <article className="card">
            <div className="icon">
              <EducationIcon />
            </div>
            <h3>Aspiring cost engineers</h3>
            <p>
              Build the technical foundation required to understand
              manufacturing and product cost.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <GearIcon />
            </div>
            <h3>Practicing professionals</h3>
            <p>
              Strengthen commodity expertise and apply structured cost
              engineering methods.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <PartnershipIcon />
            </div>
            <h3>Sourcing &amp; engineering teams</h3>
            <p>
              Develop technical insight for sourcing, value engineering and
              commercial reviews.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Learning and qualification</h2>
        </SectionHeading>
        <div className="text-split">
          <div>
            <p>
              Programs focus on what you learn. Certifications define the
              competency level you can demonstrate. Your learning pathway and
              applicable qualification depend on your experience and chosen
              specialization.
            </p>
            <Link to="/certifications" className="link">
              See the qualification pathway <ArrowIcon />
            </Link>
          </div>
          <div className="mini-panel">
            <ul className="plain-list">
              <li>
                <CheckIcon />
                <span>Structured technical learning</span>
              </li>
              <li>
                <CheckIcon />
                <span>Guided practical assignments</span>
              </li>
              <li>
                <CheckIcon />
                <span>Mentorship and competency assessments</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Choose your next learning pathway.</h2>
          <p>
            Contact us to confirm eligibility, curriculum, upcoming batches and
            fees.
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
