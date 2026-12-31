import { Link } from 'react-router-dom'
import { ArrowIcon, EducationIcon, TargetIcon, UserIcon } from './Icons'
import SectionHeading from './SectionHeading'

export default function CorporateServices() {
  return (
    <section className="section">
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
  )
}
