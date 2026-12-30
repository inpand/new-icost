import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Electronics() {
  return (
    <main id="electronics" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Electronics Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Electronics Cost Engineering</h1>
          <p>Develop practical expertise in PCB and PCBA costing.</p>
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
          <p>PCB fabrication and electronic assembly.</p>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>PCB Cost Engineering</h3>
            <p>
              Board construction, fabrication processes, panel utilization and
              technical cost drivers.
            </p>
          </article>
          <article>
            <h3>PCBA Cost Engineering</h3>
            <p>
              Electronic BOM, surface-mount and through-hole assembly,
              inspection and testing.
            </p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who should join?</h2>
        </SectionHeading>
        <p>
          Electronics, sourcing, manufacturing and cost engineering
          professionals.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>What you will develop</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>Interpret electronic BOM and board specifications.</span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Understand fabrication and assembly process requirements.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Develop structured cost models for electronics.</span>
          </li>
        </ul>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Qualification pathway</h2>
        </SectionHeading>
        <div className="inline-panel">
          <strong>CEA™ · CEP-EL™</strong>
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
