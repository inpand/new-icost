import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Beyond() {
  return (
    <main id="beyond" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Beyond Technical</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Beyond Technical</h1>
          <p>
            Strengthen the professional skills that extend engineering impact.
          </p>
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
          <p>Strategic, managerial and commercial competencies.</p>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Strategic Cost Management</h3>
            <p>
              Cost reduction strategy, target cost and opportunity development.
            </p>
          </article>
          <article>
            <h3>Fact-Based Negotiation</h3>
            <p>
              Preparation, technical evidence, alternatives and stakeholder
              alignment.
            </p>
          </article>
          <article>
            <h3>Strategic Sourcing</h3>
            <p>Supplier evaluation and business decision-making.</p>
          </article>
          <article>
            <h3>Leadership &amp; Communication</h3>
            <p>
              Business acumen, stakeholder management and executive
              communication.
            </p>
          </article>
          <article>
            <h3>Career &amp; Interview Mastery</h3>
            <p>
              Technical interview preparation, role transitions and professional
              development.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who should join?</h2>
        </SectionHeading>
        <p>
          Experienced engineers, sourcing professionals and aspiring technical
          leaders.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>What you will develop</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>Communicate technical findings with clarity.</span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Prepare evidence-led negotiations and cost improvement
              recommendations.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Develop strategic judgment and professional confidence.</span>
          </li>
        </ul>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Qualification pathway</h2>
        </SectionHeading>
        <div className="inline-panel">
          <strong>Beyond Technical mentorship · CEE™ as applicable</strong>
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
