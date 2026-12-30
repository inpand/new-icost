import {
  ArrowIcon,
  EducationIcon,
  UserIcon,
  GearIcon,
  TargetIcon,
  PartnershipIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Corporate() {
  return (
    <main id="corporate" className="page">
      <Breadcrumb>
        <Link to="/services">Services</Link>
        <span> / </span>
        <span>Corporate Solutions</span>
      </Breadcrumb>
      <Banner withImage>
        <div className="page-intro">
          <h1>Build stronger cost engineering teams.</h1>
          <p>
            Specialist training, organizational capability development and
            technical hiring support tailored to industry requirements.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Corporate Solutions Enquiry'}
            >
              Request a corporate proposal
            </ActionLink>
          </div>
        </div>
        <div className="photograph ">
          <img
            src="/v72/corporate.png"
            alt="Build stronger cost engineering teams. — illustrative industrial photography"
            width="1536"
            height="1024"
          />
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Three ways to support your organization</h2>
          <p>
            Choose the service based on your business needs, team skills and
            workforce requirements.
          </p>
        </SectionHeading>
        <div className="grid grid-3">
          <Link to="/corporate-training" className="card clickable">
            <div className="icon">
              <EducationIcon />
            </div>
            <h3>Corporate Training</h3>
            <p>Build focused technical competency in teams.</p>
            <span className="link">
              Explore solution <ArrowIcon />
            </span>
          </Link>
          <Link to="/capability" className="card clickable">
            <div className="icon">
              <TargetIcon />
            </div>
            <h3>Capability Development</h3>
            <p>
              Develop sustainable internal cost engineering methods and
              expertise.
            </p>
            <span className="link">
              Explore solution <ArrowIcon />
            </span>
          </Link>
          <Link to="/hiring" className="card clickable">
            <div className="icon">
              <UserIcon />
            </div>
            <h3>Technical Hiring Support</h3>
            <p>
              Assess candidates against role-specific technical requirements.
            </p>
            <span className="link">
              Explore solution <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who we work with</h2>
        </SectionHeading>
        <div className="grid grid-3">
          <article className="card">
            <div className="icon">
              <GearIcon />
            </div>
            <h3>Engineering leaders</h3>
            <p>
              Cost engineering, design, manufacturing and value engineering
              functions.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <PartnershipIcon />
            </div>
            <h3>Commercial teams</h3>
            <p>
              Strategic sourcing, procurement, purchasing and supplier
              development.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <UserIcon />
            </div>
            <h3>HR &amp; talent leaders</h3>
            <p>
              Team capability development and technical candidate evaluation.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>How an engagement works</h2>
        </SectionHeading>
        <div className="process">
          <article>
            <span>01</span>
            <h3>Understand</h3>
            <p>
              Discuss business objectives, products, competencies and
              constraints.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Define</h3>
            <p>
              Agree the scope, timeline, deliverables and assessment approach.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Deliver</h3>
            <p>
              Execute the agreed training, capability development or hiring
              support.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Review</h3>
            <p>Review outcomes and determine next steps.</p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Looking for engineering cost analysis?</h2>
        </SectionHeading>
        <aside className="notice">
          <div className="icon">
            <TargetIcon />
          </div>
          <div>
            <h3>CostDEX</h3>
            <p>
              For organizations requiring professional should-cost modeling,
              cost breakdown analysis or supplier quotation reviews.
            </p>
          </div>
          <Link to="/costdex" className="link">
            Explore CostDEX <ArrowIcon />
          </Link>
        </aside>
      </section>
      <section className="action-band">
        <div>
          <h2>Let us understand your organization’s needs.</h2>
          <p>
            Request a customized proposal for Corporate Training, Capability
            Development or Technical Hiring Support.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Corporate Solutions Enquiry'}
          >
            Request a corporate proposal
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
