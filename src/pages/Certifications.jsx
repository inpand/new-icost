import {
  ArrowIcon,
  GearIcon,
  ChipIcon,
  WorkflowIcon,
  TargetIcon,
  CheckIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Certifications() {
  return (
    <main id="certifications" className="page">
      <Breadcrumb>
        <Link to="/services">Services</Link>
        <span> / </span>
        <span>Certifications</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Professional certification pathways.</h1>
          <p>
            Progress through CEA™, CEP™ and CEE™ according to your professional
            competency and experience.
          </p>
          <div className="actions">
            <ActionLink
              to="/contact"
              variant="primary"
              category={'Certification Enquiry'}
            >
              Discuss your qualification
            </ActionLink>
          </div>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Certification pyramid</h2>
          <p>
            The three levels reflect increasing technical and professional
            competency.
          </p>
        </SectionHeading>
        <div className="pyramid-layout">
          <div className="pyramid">
            <svg
              viewBox="0 0 440 290"
              role="img"
              aria-label="Certification progression, CEA Associate at the base, CEP Practitioner in the middle, CEE Expert at the top"
            >
              <path d="M220 7L286 103H154Z" fill="#dceaf4" stroke="#91b4cf" />
              <text
                x="220"
                y="55"
                fontSize="11"
                textAnchor="middle"
                fill="#163c63"
              >
                LEVEL 3
              </text>
              <text
                x="220"
                y="76"
                textAnchor="middle"
                fontSize="24"
                fontWeight="650"
                fill="#163c63"
              >
                CEE™
              </text>
              <text
                x="220"
                y="92"
                textAnchor="middle"
                fontSize="12"
                fill="#163c63"
              >
                Expert
              </text>
              <path d="M148 112H292L350 194H90Z" fill="#8eb8dc" />
              <text
                x="220"
                y="137"
                textAnchor="middle"
                fontSize="12"
                fill="#142d4c"
              >
                LEVEL 2
              </text>
              <text
                x="220"
                y="164"
                textAnchor="middle"
                fontSize="28"
                fontWeight="650"
                fill="#142d4c"
              >
                CEP™
              </text>
              <text
                x="220"
                y="182"
                textAnchor="middle"
                fontSize="13"
                fill="#142d4c"
              >
                Practitioner
              </text>
              <path d="M84 203H356L422 284H18Z" fill="#153b62" />
              <text
                x="220"
                y="226"
                textAnchor="middle"
                fontSize="12"
                fill="#fff"
              >
                LEVEL 1
              </text>
              <text
                x="220"
                y="253"
                textAnchor="middle"
                fontSize="30"
                fontWeight="650"
                fill="#fff"
              >
                CEA™
              </text>
              <text
                x="220"
                y="272"
                textAnchor="middle"
                fontSize="14"
                fill="#fff"
              >
                Associate
              </text>
            </svg>
          </div>
          <div className="pyramid-desc">
            <Link to="/cee">
              <span className="meta">Level 3 · 6 months</span>
              <h3>CEE™ — Cost Engineering Expert</h3>
              <p>Advance into technical expertise and strategic application.</p>
              <ArrowIcon />
            </Link>
            <Link to="/cep">
              <span className="meta">Level 2 · 90 days</span>
              <h3>CEP™ — Cost Engineering Practitioner</h3>
              <p>
                Develop technology-specific costing skills and practical models.
              </p>
              <ArrowIcon />
            </Link>
            <Link to="/cea">
              <span className="meta">Level 1 · 30–45 days</span>
              <h3>CEA™ — Cost Engineering Associate</h3>
              <p>Build a common foundation in practical cost engineering.</p>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Compare the qualifications</h2>
        </SectionHeading>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Level</th>
                <th scope="col">Qualification</th>
                <th scope="col">Duration</th>
                <th scope="col">Focus</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Level 1</td>
                <td>CEA™ — Cost Engineering Associate</td>
                <td>30–45 days</td>
                <td>
                  Build a common foundation in practical cost engineering.
                </td>
              </tr>
              <tr>
                <td>Level 2</td>
                <td>CEP™ — Cost Engineering Practitioner</td>
                <td>90 days</td>
                <td>
                  Develop technology-specific costing skills and practical
                  models.
                </td>
              </tr>
              <tr>
                <td>Level 3</td>
                <td>CEE™ — Cost Engineering Expert</td>
                <td>6 months</td>
                <td>
                  Advance into technical expertise and strategic application.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Level 2 specializations</h2>
        </SectionHeading>
        <div className="grid grid-3">
          <Link to="/mechanical" className="card clickable">
            <div className="icon">
              <GearIcon />
            </div>
            <h3>CEP-ME™</h3>
            <p>Mechanical Cost Engineering</p>
            <span className="link">
              View program <ArrowIcon />
            </span>
          </Link>
          <Link to="/electronics" className="card clickable">
            <div className="icon">
              <ChipIcon />
            </div>
            <h3>CEP-EL™</h3>
            <p>Electronics Cost Engineering</p>
            <span className="link">
              View program <ArrowIcon />
            </span>
          </Link>
          <Link to="/electromechanical" className="card clickable">
            <div className="icon">
              <WorkflowIcon />
            </div>
            <h3>CEP-EM™</h3>
            <p>Electromechanical Cost Engineering</p>
            <span className="link">
              View program <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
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
            <ActionLink to="/aice" variant="light">
              Explore AICE™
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
      <aside className="notice">
        <div className="icon">
          <TargetIcon />
        </div>
        <div>
          <h3>Professional Diploma in Cost Engineering</h3>
          <p>
            Upcoming program. Curriculum and admission information will be
            announced.
          </p>
        </div>
        <Link to="/diploma" className="link">
          Program information <ArrowIcon />
        </Link>
      </aside>
      <section className="section ">
        <SectionHeading>
          <h2>Assessment and qualification</h2>
        </SectionHeading>
        <ul className="plain-list">
          <li>
            <CheckIcon />
            <span>
              Qualification eligibility is reviewed against the relevant
              learning pathway.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Assessment includes applicable learning, practical work and
              competency evaluation.
            </span>
          </li>
          <li>
            <CheckIcon />
            <span>
              Certification is issued by iCost Academy; final eligibility and
              assessment requirements apply.
            </span>
          </li>
        </ul>
        <div className="section-end">
          <Link to="/verify" className="link">
            Certificate verification <ArrowIcon />
          </Link>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Plan your certification journey.</h2>
          <p>
            Confirm the appropriate qualification, prerequisites and upcoming
            batch.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Certification Enquiry'}
          >
            Certification enquiry
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
