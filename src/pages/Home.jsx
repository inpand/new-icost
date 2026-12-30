import {
  ArrowIcon,
  EducationIcon,
  BuildingIcon,
  ChatIcon,
  LibraryIcon,
  UserIcon,
  GearIcon,
  CardArrowIcon,
  ChipIcon,
  WorkflowIcon,
  ProfessionalIcon,
  BrainIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function Home() {
  return (
    <main id="home" className="page home-page">
      <section className="home-hero">
        <div className="hero-text">
          <span className="eyebrow brand-kicker">
            School of Cost Engineering
          </span>
          <h1>
            Build expertise.
            <br />
            <span>Engineer better costs.</span>
          </h1>
          <p className="hero-lead">
            Practical education, professional certifications and
            industry-focused cost engineering solutions.
          </p>
          <p>
            iCost Academy helps engineers, sourcing professionals and
            organizations develop the capabilities to understand product cost,
            improve value and make better business decisions.
          </p>
          <div className="actions">
            <ActionLink to="/programs" variant="primary">
              Explore learning programs
            </ActionLink>
            <ActionLink to="/corporate" variant="secondary">
              Solutions for organizations
            </ActionLink>
          </div>
          <div className="hero-note">Empowering Cost Engineers</div>
        </div>
        <div className="photograph hero-photo">
          <img
            src="/v72/hero.png"
            alt="Illustrative industrial cost engineering workstation with a CAD model and manufactured components"
            width="1536"
            height="1024"
          />
        </div>
      </section>
      <section className="audience-section">
        <div className="audience-card">
          <div className="audience-title">
            <div className="icon">
              <EducationIcon />
            </div>
            <div>
              <h2>For individuals</h2>
              <p>Engineers, students and industry professionals</p>
            </div>
          </div>
          <div className="audience-links">
            <Link to="/programs">
              <div>
                <strong>Programs</strong>
                <span>Build practical technical and professional skills.</span>
              </div>
              <ArrowIcon />
            </Link>
            <Link to="/certifications">
              <div>
                <strong>Certifications</strong>
                <span>
                  Choose the qualification that matches your experience.
                </span>
              </div>
              <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="audience-card">
          <div className="audience-title">
            <div className="icon">
              <BuildingIcon />
            </div>
            <div>
              <h2>For organizations</h2>
              <p>Engineering leaders, HR and business teams</p>
            </div>
          </div>
          <div className="audience-links">
            <Link to="/corporate">
              <div>
                <strong>Corporate Solutions</strong>
                <span>
                  Develop teams, strengthen capability and evaluate talent.
                </span>
              </div>
              <ArrowIcon />
            </Link>
            <Link to="/costdex">
              <div>
                <strong>CostDEX</strong>
                <span>
                  Professional should-costing and cost analysis services.
                </span>
              </div>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section intro-section">
        <div>
          <span className="eyebrow">About iCost Academy</span>
          <h2>Bridging engineering education and industrial expectations.</h2>
          <p>
            Cost engineering requires more than knowing a price. It requires an
            understanding of manufacturing, materials, technology, design
            decisions and business context. Our learning approach combines
            technical knowledge, applied mentorship and professional competency
            development.
          </p>
          <Link to="/about" className="link">
            Get to know iCost Academy <ArrowIcon />
          </Link>
        </div>
        <div className="founder-fact">
          <span>Industry-led expertise</span>
          <strong>20+</strong>
          <p>
            Years of the founder's industry experience in cost engineering,
            should-costing and value engineering.
          </p>
        </div>
      </section>
      <section className="section program-overview">
        <SectionHeading>
          <h2>Find the right learning pathway</h2>
          <p>
            Choose a specialization aligned with your products, manufacturing
            processes and career goals.
          </p>
        </SectionHeading>
        <div className="specialization-list">
          <Link to="/mechanical" className="specialization">
            <div className="icon">
              <GearIcon />
            </div>
            <div>
              <h3>Mechanical Cost Engineering</h3>
              <p>Should-costing across six manufacturing commodity groups.</p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/electronics" className="specialization">
            <div className="icon">
              <ChipIcon />
            </div>
            <div>
              <h3>Electronics Cost Engineering</h3>
              <p>
                PCB fabrication, electronic components and assembly costing.
              </p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/electromechanical" className="specialization">
            <div className="icon">
              <WorkflowIcon />
            </div>
            <div>
              <h3>Electromechanical Cost Engineering</h3>
              <p>Low- and high-voltage wiring harness cost engineering.</p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/beyond" className="specialization">
            <div className="icon">
              <ProfessionalIcon />
            </div>
            <div>
              <h3>Beyond Technical</h3>
              <p>
                Strategic cost management, negotiation and professional
                effectiveness.
              </p>
            </div>
            <CardArrowIcon />
          </Link>
          <Link to="/aice" className="specialization">
            <div className="icon">
              <BrainIcon />
            </div>
            <div>
              <h3>AICE™</h3>
              <p>AI-Enabled Cost Engineering · 12-month mentorship.</p>
            </div>
            <CardArrowIcon />
          </Link>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Professional certification pathways</h2>
          <p>
            Three levels of competency development, from Associate to
            Practitioner to Expert.
          </p>
        </SectionHeading>
        <div className="level-grid">
          <Link to="/cea" className="level-card">
            <div className="level-label">
              <span>Level 1</span>
              <span>30–45 days</span>
            </div>
            <strong>CEA™</strong>
            <h3>Cost Engineering Associate</h3>
            <p>Build a common foundation in practical cost engineering.</p>
            <span className="link">
              Qualification details <ArrowIcon />
            </span>
          </Link>
          <Link to="/cep" className="level-card">
            <div className="level-label">
              <span>Level 2</span>
              <span>90 days</span>
            </div>
            <strong>CEP™</strong>
            <h3>Cost Engineering Practitioner</h3>
            <p>
              Develop technology-specific costing skills and practical models.
            </p>
            <span className="link">
              Qualification details <ArrowIcon />
            </span>
          </Link>
          <Link to="/cee" className="level-card">
            <div className="level-label">
              <span>Level 3</span>
              <span>6 months</span>
            </div>
            <strong>CEE™</strong>
            <h3>Cost Engineering Expert</h3>
            <p>Advance into technical expertise and strategic application.</p>
            <span className="link">
              Qualification details <ArrowIcon />
            </span>
          </Link>
        </div>
        <div className="section-end">
          <Link to="/certifications" className="link">
            View the certification framework <ArrowIcon />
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
      <section className="section enterprise-section">
        <div className="photograph ">
          <img
            src="/v72/corporate.png"
            alt="Illustrative engineering team reviewing manufacturing and cost information"
            width="1536"
            height="1024"
          />
        </div>
        <div>
          <SectionHeading>
            <span className="eyebrow">Corporate Solutions</span>
            <h2>Develop the capability of your organization.</h2>
            <p>
              Build the right technical skills, consistent methodologies and
              specialist talent.
            </p>
          </SectionHeading>
          <div className="line-list">
            <article>
              <h3>Corporate Training</h3>
              <p>
                Customized technical training aligned with your products and
                team requirements.
              </p>
            </article>
            <article>
              <h3>Capability Development</h3>
              <p>
                A structured approach to developing internal cost engineering
                capability.
              </p>
            </article>
            <article>
              <h3>Technical Hiring Support</h3>
              <p>
                Specialist assessment and interview support for technical
                positions.
              </p>
            </article>
          </div>
          <div className="actions">
            <ActionLink to="/corporate" variant="primary">
              Explore Corporate Solutions
            </ActionLink>
            <Link to="/costdex" className="link">
              Need a should-costing service? <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <SectionHeading>
          <h2>iCost Ecosystem</h2>
          <p>
            Extend your learning, engineering productivity and career
            development through four complementary initiatives.
          </p>
        </SectionHeading>
        <div className="grid grid-4">
          <Link to="/icostai" className="card clickable">
            <div className="icon">
              <BrainIcon />
            </div>
            <h3>iCost AI</h3>
            <p>
              Interactive product should-cost estimation tool and CAD-enabled
              sheet metal workbench.
            </p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
          <Link to="/gpt" className="card clickable">
            <div className="icon">
              <ChatIcon />
            </div>
            <h3>iCostGPT</h3>
            <p>Specialized conversational assistance for cost engineering.</p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
          <Link to="/knowledge-hub" className="card clickable">
            <div className="icon">
              <LibraryIcon />
            </div>
            <h3>iCost Knowledge Hub</h3>
            <p>Technical articles, references and engineering resources.</p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
          <Link to="/talent" className="card clickable">
            <div className="icon">
              <UserIcon />
            </div>
            <h3>iCost Talent Connect</h3>
            <p>Professional career and employer connections.</p>
            <span className="link">
              Explore <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Learn from the professional community</h2>
        </SectionHeading>
        <div className="community-row">
          <div>
            <h3>Our learners and their professional journeys</h3>
            <p>
              iCost Academy brings together professionals interested in cost
              engineering, manufacturing, sourcing and value improvement.
            </p>
            <Link to="/success" className="link">
              Student Success Stories <ArrowIcon />
            </Link>
          </div>
          <div>
            <h3>Industries we address</h3>
            <p>
              Automotive, industrial manufacturing, electronics, aerospace,
              energy and engineering services.
            </p>
            <Link to="/about" className="link">
              Our community and approach <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Latest insights</h2>
          <p>
            Perspectives on the work of cost engineers and the skills shaping
            the profession.
          </p>
        </SectionHeading>
        <div className="article-list">
          <Link to="/article-estimator" className="article-tile">
            <span className="meta">Cost engineering</span>
            <h3>Cost Engineer vs. Cost Estimator</h3>
            <p>
              What distinguishes estimation from cost engineering in industrial
              practice?
            </p>
            <span className="link">
              Read article <ArrowIcon />
            </span>
          </Link>
          <Link to="/article-negotiation" className="article-tile">
            <span className="meta">Negotiation</span>
            <h3>Moving Beyond Supplier Price</h3>
            <p>
              Prepare more productive supplier discussions using technical
              evidence.
            </p>
            <span className="link">
              Read article <ArrowIcon />
            </span>
          </Link>
          <Link to="/article-ai" className="article-tile">
            <span className="meta">AI-enabled engineering</span>
            <h3>How AI Is Changing Cost Engineering</h3>
            <p>
              A practical look at responsible AI adoption in engineering work.
            </p>
            <span className="link">
              Read article <ArrowIcon />
            </span>
          </Link>
        </div>
        <div className="section-end">
          <Link to="/knowledge-hub" className="link">
            Explore Knowledge Hub <ArrowIcon />
          </Link>
        </div>
      </section>
      <section className="section event-strip">
        <div className="event-date">
          <strong>10</strong>
          <span>JAN 2027</span>
        </div>
        <div>
          <span className="eyebrow">Upcoming workshop</span>
          <h2>Should-Costing 101</h2>
          <p>Sunday, 9:00 AM–12:00 PM IST · Online via Zoom</p>
        </div>
        <ActionLink
          to="/contact"
          variant="secondary"
          category={'Workshop Enquiry'}
        >
          Workshop enquiry
        </ActionLink>
      </section>
      <section className="action-band">
        <div>
          <h2>Take the next step with iCost Academy.</h2>
          <p>
            Discuss your learning objectives or organizational requirements with
            the academy.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'General Enquiry'}
          >
            Contact us
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
