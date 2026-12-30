import { ArrowIcon, CheckIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Mechanical() {
  return (
    <main id="mechanical" className="page">
      <Breadcrumb>
        <Link to="/programs">Programs</Link>
        <span> / </span>
        <span>Mechanical Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Mechanical Cost Engineering</h1>
          <p>
            Develop commodity-specific manufacturing and should-costing
            expertise.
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
          <p>Six core manufacturing commodities.</p>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Sheet Metal &amp; Stamping</h3>
            <p>
              Blank development, cutting, bending, stamping and material
              utilization.
            </p>
          </article>
          <article>
            <h3>Machining</h3>
            <p>
              Turning, milling, tooling, process routing and machine selection.
            </p>
          </article>
          <article>
            <h3>Casting</h3>
            <p>
              Sand casting and high-pressure die casting manufacturing routes.
            </p>
          </article>
          <article>
            <h3>Forging</h3>
            <p>
              Hot and cold forging, stock preparation, press selection and
              finishing.
            </p>
          </article>
          <article>
            <h3>Plastics</h3>
            <p>Injection and compression molding, materials and tooling.</p>
          </article>
          <article>
            <h3>Welding &amp; Fabrication</h3>
            <p>Welding processes, assemblies, routing and fabrication.</p>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Who should join?</h2>
        </SectionHeading>
        <p>
          Mechanical, design, manufacturing, sourcing and cost engineering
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
            <span>
              Interpret technical drawings and manufacturing requirements.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Understand process routes, equipment selection and cost drivers.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>Develop and validate bottom-up cost models.</span>
          </li>
        </ul>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Qualification pathway</h2>
        </SectionHeading>
        <div className="inline-panel">
          <strong>CEA™ · CEP-ME™ · CEE™ (where applicable)</strong>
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
