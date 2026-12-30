import {
  ArrowIcon,
  BuildingIcon,
  ProfileIcon,
  TargetIcon,
  CheckIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Talent() {
  return (
    <main id="talent" className="page">
      <Breadcrumb>
        <Link to="/ecosystem">iCost Ecosystem</Link>
        <span> / </span>
        <span>iCost Talent Connect</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Connecting talent with opportunities.</h1>
          <p>
            Career and talent connections across cost engineering, value
            engineering, sourcing and related professional functions.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Talent Connect Enquiry'}
            >
              Enquire about Talent Connect
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>For professionals and employers</h2>
        </SectionHeading>
        <div className="grid grid-2">
          <article className="card">
            <div className="icon">
              <ProfileIcon />
            </div>
            <h3>For professionals</h3>
            <p>
              Build your career, explore opportunities and connect with relevant
              professional networks.
            </p>
            <ul className="plain-list">
              <li>
                <CheckIcon />
                <span>Career readiness and interview preparation</span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  Relevant cost engineering and sourcing opportunities
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>Professional profile and future talent registration</span>
              </li>
            </ul>
            <ActionLink
              to="/contact"
              variant="secondary"
              category={'Talent Connect Enquiry'}
            >
              Register career interest
            </ActionLink>
          </article>
          <article className="card">
            <div className="icon">
              <BuildingIcon />
            </div>
            <h3>For employers</h3>
            <p>
              Connect with relevant talent and define the competencies required
              by your organization.
            </p>
            <ul className="plain-list">
              <li>
                <CheckIcon />
                <span>Technical role and competency requirements</span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  Candidate discovery as platform access becomes available
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>Specialist technical hiring support</span>
              </li>
            </ul>
            <ActionLink
              to="/contact"
              variant="secondary"
              category={'Talent Connect Enquiry'}
            >
              Discuss talent requirements
            </ActionLink>
          </article>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Specialized professional functions</h2>
        </SectionHeading>
        <div className="tag-list">
          <span>Cost Engineering</span>
          <span>Should-Costing</span>
          <span>Value Engineering</span>
          <span>Sourcing</span>
          <span>Procurement</span>
          <span>Supply Chain</span>
          <span>Commodity Management</span>
          <span>Cost Management</span>
        </div>
      </section>
      <aside className="notice">
        <div className="icon">
          <TargetIcon />
        </div>
        <div>
          <h3>Technical Hiring Support</h3>
          <p>
            For role-specific technical screening, interviews and candidate
            assessment, explore our corporate service.
          </p>
        </div>
        <Link to="/hiring" className="link">
          View hiring support <ArrowIcon />
        </Link>
      </aside>
      <section className="action-band">
        <div>
          <h2>Connect with iCost Talent Connect.</h2>
          <p>
            Talent platform access is subject to availability; recruitment and
            hiring outcomes are not guaranteed.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Talent Connect Enquiry'}
          >
            Contact Talent Connect
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
