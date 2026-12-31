import AboutPractice from '../components/AboutPractice'
import {
  ArrowIcon,
  GlobeIcon,
  TargetIcon,
  CheckIcon,
} from '../components/Icons'
import { Link } from 'react-router-dom'
import AboutBanner from '../components/AboutBanner'
import SectionHeading from '../components/SectionHeading'
export default function About() {
  return (
    <main id="about">
      <AboutBanner />
      <div className="page" id="academy-identity">
        <section className="section" id="academy-purpose">
          <SectionHeading>
            <h2>Our purpose</h2>
          </SectionHeading>
          <div className="text-split">
            <div>
              <p>
                iCost Academy is a specialized School of Cost Engineering,
                established to develop industry-relevant competencies in
                should-costing, manufacturing process economics, value engineering
                and strategic cost management.
              </p>
              <p>
                Our focus is the practical application of engineering knowledge.
                We help people develop the technical confidence to analyze costs,
                communicate their findings and contribute to business decisions.
              </p>
            </div>
            <aside className="quote-panel">
              <h3>Empowering Cost Engineers</h3>
              <p>
                We connect manufacturing knowledge, practical learning and
                professional development.
              </p>
            </aside>
          </div>
        </section>
        <section className="section ">
          <SectionHeading>
            <h2>Vision, mission and core values</h2>
          </SectionHeading>
          <div className="grid grid-3">
            <article className="card">
              <div className="icon">
                <GlobeIcon />
              </div>
              <h3>Vision</h3>
              <p>
                Build a professional learning ecosystem for the next generation of
                cost engineers.
              </p>
            </article>
            <article className="card">
              <div className="icon">
                <TargetIcon />
              </div>
              <h3>Mission</h3>
              <p>
                Bridge education and industry through applied engineering
                knowledge and mentorship.
              </p>
            </article>
            <article className="card">
              <div className="icon">
                <CheckIcon />
              </div>
              <h3>Core values</h3>
              <p>
                Technical integrity, transparency, professional responsibility and
                continuous learning.
              </p>
            </article>
          </div>
        </section>
        <section className="section" id="leadership">
          <SectionHeading>
            <h2>Founder &amp; leadership</h2>
          </SectionHeading>
          <div className="founder-profile">
            <div className="founder-initials">MMK</div>
            <div>
              <h3>MM Kuppusamy</h3>
              <span className="meta">Program Director | iCost Academy</span>
              <p>
                Over 20 years of industry experience in cost engineering,
                should-costing, value engineering and strategic sourcing support.
                His experience spans major manufacturing commodities, cost
                modeling methodologies and industrial costing tools.
              </p>
              <p>
                His approach emphasizes manufacturing knowledge, practical
                application and the ability to explain technical decisions in a
                business context.
              </p>
            </div>
          </div>
        </section>
        <section className="section ">
          <SectionHeading>
            <h2>How we teach</h2>
          </SectionHeading>
          <div className="process">
            <article>
              <span>01</span>
              <h3>Understand</h3>
              <p>Study the product, processes and manufacturing requirements.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Apply</h3>
              <p>
                Develop practical models and assignments using engineering
                principles.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Validate</h3>
              <p>
                Review assumptions, build confidence and demonstrate competency.
              </p>
            </article>
          </div>
        </section>
        <AboutPractice />
        <section className="section ">
          <SectionHeading>
            <h2>Our community</h2>
          </SectionHeading>
          <div className="text-split">
            <div>
              <p>
                We welcome students and professionals across engineering,
                sourcing, procurement, supply chain and manufacturing functions.
              </p>
              <Link to="/success" className="link">
                Student Success Stories <ArrowIcon />
              </Link>
            </div>
            <div className="industry-list">
              <h3>Relevant industries</h3>
              <p>
                Automotive · Electronics · Industrial Manufacturing · Energy ·
                Aerospace · Engineering Services
              </p>
            </div>
          </div>
        </section>
        <section className="about-engage" aria-labelledby="about-engage-title">
          <span className="about-profile-label eyebrow">Engage with us</span>
          <h2 id="about-engage-title">
            Build your expertise.<br />
            Strengthen your organization.
          </h2>
          <p>
            Explore a professional development pathway or discuss a tailored
            corporate engagement.
          </p>
          <div className="actions">
            <Link className="light" to="/programs">Explore Programs</Link>
            <Link
              className="light-outline"
              to="/contact"
              state={{ category: 'Corporate Solutions Enquiry' }}
            >
              Corporate Enquiries
            </Link>
            <Link className="light-outline" to="/contact">Contact Us</Link>
          </div>
        </section>
      </div>
    </main>
  )
}
