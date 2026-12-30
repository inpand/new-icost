import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Diploma() {
  return (
    <main id="diploma" className="page">
      <Breadcrumb>
        <Link to="/certifications">Certifications</Link>
        <span> / </span>
        <span>Professional Diploma</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Professional Diploma in Cost Engineering</h1>
          <p>Upcoming professional education pathway.</p>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Program information</h2>
        </SectionHeading>
        <p>
          The academy is developing this program. Curriculum, duration,
          eligibility and assessment details will be announced when finalized.
        </p>
      </section>
      <section className="action-band">
        <div>
          <h2>Register your interest.</h2>
          <p>Ask about upcoming diploma announcements.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Certification Enquiry'}
          >
            Contact the academy
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
