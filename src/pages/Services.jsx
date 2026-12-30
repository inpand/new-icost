import {
  ArrowIcon,
  EducationIcon,
  AwardIcon,
  BuildingIcon,
  CalculatorIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Services() {
  return (
    <main id="services" className="page">
      <Breadcrumb>
        <span>Services</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Services for professionals and organizations.</h1>
          <p>
            Choose learning and certification for individual development, or
            specialist services for your organization.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'General Enquiry'}
            >
              Speak to the academy
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>For individuals</h2>
        </SectionHeading>
        <div className="grid grid-2">
          <Link to="/programs" className="card clickable">
            <div className="icon">
              <EducationIcon />
            </div>
            <h3>Programs</h3>
            <p>
              Develop technical and professional competencies through structured
              learning.
            </p>
            <span className="link">
              Explore programs <ArrowIcon />
            </span>
          </Link>
          <Link to="/certifications" className="card clickable">
            <div className="icon">
              <AwardIcon />
            </div>
            <h3>Certifications</h3>
            <p>Understand the competency levels and qualification pathways.</p>
            <span className="link">
              View certifications <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>For organizations</h2>
        </SectionHeading>
        <div className="grid grid-2">
          <Link to="/corporate" className="card clickable">
            <div className="icon">
              <BuildingIcon />
            </div>
            <h3>Corporate Solutions</h3>
            <p>
              Customized training, capability development and technical hiring
              support.
            </p>
            <span className="link">
              Explore solutions <ArrowIcon />
            </span>
          </Link>
          <Link to="/costdex" className="card clickable">
            <div className="icon">
              <CalculatorIcon />
            </div>
            <h3>CostDEX</h3>
            <p>
              Professional should-costing, cost breakdown and supplier quotation
              analysis.
            </p>
            <span className="link">
              Explore services <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Discuss your requirements.</h2>
          <p>
            We can help you identify an appropriate service or learning pathway.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'General Enquiry'}
          >
            Contact the academy
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
