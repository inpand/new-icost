import AiceFeature from '../components/AiceFeature'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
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
          <h1>AICE™ — AI-Enabled Cost Engineering</h1>
          <p>
            A 12-month structured mentorship program integrating AI into
            practical cost engineering workflows.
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
      <AiceFeature>
        <ActionLink to="/aice/explore" variant="light">
          Explore AICE™
        </ActionLink>
      </AiceFeature>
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
