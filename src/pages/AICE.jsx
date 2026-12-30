import {
  ArrowIcon,
  BrainIcon,
  TargetIcon,
  CheckIcon,
  TableIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function AICE() {
  return (
    <main id="aice" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>AICE™ — AI-Enabled Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">
            AICE™ · Special professional mentorship
          </span>
          <h1>AI-Enabled Cost Engineering</h1>
          <p>
            A 12-month professional mentorship program for applying artificial
            intelligence to cost engineering workflows, combining 20 planned
            modules with guided implementation projects.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'AICE™ Programme Enquiry'}
            >
              Request AICE™ details
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="aice-feature">
        <div className="aice-copy">
          <span className="eyebrow">Special mentorship program</span>
          <h2>
            AICE™
            <br />
            <span>AI-Enabled Cost Engineering</span>
          </h2>
          <p>
            A 12-month program for professionals ready to integrate AI into
            their cost engineering work.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="light"
              category={'AICE™ Programme Enquiry'}
            >
              Request AICE™ details
            </ActionLink>
          </div>
        </div>
        <div className="aice-facts">
          <div className="aice-metrics">
            <div>
              <strong>12</strong>
              <span>Months</span>
            </div>
            <div>
              <strong>20</strong>
              <span>Planned modules</span>
            </div>
          </div>
          <div className="phase">
            <span>Phase 1 · 6 months</span>
            <h3>Mentorship</h3>
            <p>
              Structured learning, workflows, assignments and practical
              guidance.
            </p>
          </div>
          <div className="phase">
            <span>Phase 2 · 6 months</span>
            <h3>Execution</h3>
            <p>Applied projects, mentor reviews and final assessment.</p>
          </div>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who is AICE™ for?</h2>
        </SectionHeading>
        <div className="text-split">
          <p>
            Cost engineers and experienced engineering or sourcing professionals
            who want to apply artificial intelligence to practical cost
            engineering work.
          </p>
          <div className="mini-panel">
            <ul className="plain-list">
              <li>
                <CheckIcon />
                <span>AI-enabled engineering workflows</span>
              </li>
              <li>
                <CheckIcon />
                <span>Applied projects and mentor guidance</span>
              </li>
              <li>
                <CheckIcon />
                <span>Competency development and assessment</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Focus areas</h2>
        </SectionHeading>
        <div className="grid grid-3">
          <article className="card">
            <div className="icon">
              <BrainIcon />
            </div>
            <h3>AI-enabled engineering</h3>
            <p>Understand responsible AI use and design practical workflows.</p>
          </article>
          <article className="card">
            <div className="icon">
              <TableIcon />
            </div>
            <h3>Cost engineering applications</h3>
            <p>
              Apply AI to information processing, engineering documentation and
              modeling support.
            </p>
          </article>
          <article className="card">
            <div className="icon">
              <TargetIcon />
            </div>
            <h3>Implementation projects</h3>
            <p>
              Build and validate workflows in guided real-world applications.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Apply your learning with digital engineering tools</h2>
        </SectionHeading>
        <p>
          AICE™ is the structured 12-month mentorship program. iCost AI is a
          separate product should-cost estimation tool within the iCost
          Ecosystem.
        </p>
        <Link to="/icostai" className="link">
          Explore the iCost AI tool <ArrowIcon />
        </Link>
      </section>
      <section className="action-band">
        <div>
          <h2>Develop AI-enabled cost engineering capabilities.</h2>
          <p>
            Ask about the 20-module curriculum, eligibility and mentorship
            availability.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'AICE™ Programme Enquiry'}
          >
            Register interest in AICE™
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
