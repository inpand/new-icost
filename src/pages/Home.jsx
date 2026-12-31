import { useState, useEffect } from 'react'
import AiceFeature from '../components/AiceFeature'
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
const HERO_SLIDES = [
  {
    id: 'expertise',
    mergeRight: false,
    image: '/v72/hero-office.jpg',
    eyebrow: 'School of Cost Engineering',
    titleLines: ['Build expertise.'],
    titleAccent: 'Engineer better costs.',
    lead: 'Practical education, professional certifications and industry-focused cost engineering solutions.',
    body: 'iCost Academy helps engineers, sourcing professionals and organizations develop the capabilities to understand product cost, improve value and make better business decisions.',
    primaryCta: { label: 'Explore learning programs', to: '/programs' },
    secondaryCta: { label: 'Solutions for organizations', to: '/corporate' },
  },
  {
    id: 'knowledge',
    mergeRight: true,
    image: '/v72/hero.png',
    eyebrow: null,
    titleLines: ['Engineering Knowledge.', 'Cost Intelligence.'],
    titleAccent: 'Business Value.',
    lead: 'Master Cost Engineering, Should-Costing and Value Engineering through industry-led mentorship, hands-on cost modeling, professional certifications and corporate capability development.',
    body: null,
    primaryCta: { label: 'Explore Programs', to: '/programs' },
    secondaryCta: { label: 'Explore Corporate Solutions', to: '/corporate' },
  },
]

const HERO_HIGHLIGHTS = [
  'Industry-Led Live Mentorship',
  'Hands-On Should-Cost Modeling',
  'Competency-Based Certification',
]

const HERO_STATS = [
  { value: '20+', label: 'Years of Founder Industry Experience', icon: 'cap' },
  { value: '3,000+', label: 'Professional Community Reach', icon: 'community' },
  { value: '12,000+', label: 'LinkedIn Followers', icon: 'linkedin' },
  { value: '500+', label: 'Global Cost Engineering Conference Registrations', icon: 'calendar' },
]

function HeroStatIcon({ type }) {
  if (type === 'cap') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 2 8l10 5 8-4v5h2V8L12 3Zm-6 8.8V16c0 2.2 2.7 4 6 4s6-1.8 6-4v-4.2l-6 3-6-3Z" />
      </svg>
    )
  }
  if (type === 'community') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3Zm-8 0c1.7 0 3-1.3 3-3S9.7 5 8 5 5 6.3 5 8s1.3 3 3 3Zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13Zm8 0c-.3 0-.6 0-1 .1 1.2.8 2 2 2 3.4V19h6v-2.5c0-2.3-4.7-3.5-7-3.5Z" />
      </svg>
    )
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.7v-8h2.6v8ZM7 8.9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm11 9.1h-2.6v-4.1c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3 1-.1.2-.1.4-.1.7V18h-2.6v-8h2.5v1.1c.4-.6 1-1.3 2.4-1.3 1.7 0 3 1.1 3 3.6V18Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 16H5V10h14v10ZM5 8V6h14v2H5Zm5.5 8.5-2.8-2.8 1.4-1.4 1.4 1.4 3.9-3.9 1.4 1.4-5.3 5.3Z" />
    </svg>
  )
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 30000)
    return () => clearInterval(timer)
  }, [activeSlide])

  const slide = HERO_SLIDES[activeSlide]

  return (
    <main id="home" className="home-page">
      <section
        className={`home-hero-banner${slide.mergeRight ? ' is-merge-right' : ''}`}
        style={{ backgroundImage: `url('${slide.image}')` }}
        aria-label="iCost Academy Hero"
      >
        <div className="home-hero-scrim" aria-hidden="true" />
        <div className="home-hero-inner">
          <div key={slide.id} className="home-hero-slide">
            {slide.eyebrow && (
              <span className="home-hero-eyebrow">{slide.eyebrow}</span>
            )}
            <h1>
              {slide.titleLines.map((line) => (
                <span key={line} className="hero-title-line">
                  {line}
                </span>
              ))}
              <span className="hero-title-accent">{slide.titleAccent}</span>
            </h1>
            <p className="home-hero-lead">{slide.lead}</p>
            {slide.body && <p className="home-hero-body">{slide.body}</p>}
            <div className="actions home-hero-actions">
              <ActionLink to={slide.primaryCta.to} variant="hero-white">
                {slide.primaryCta.label}
              </ActionLink>
              <ActionLink to={slide.secondaryCta.to} variant="hero-white">
                {slide.secondaryCta.label}
              </ActionLink>
            </div>
          </div>

          <ul className="home-hero-highlights" aria-label="Key program highlights">
            {HERO_HIGHLIGHTS.map((item) => (
              <li key={item}>
                <span className="highlight-check" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="9" />
                    <path d="M6.5 10.2 8.9 12.6 13.7 7.6" />
                  </svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="home-hero-dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Show slide ${idx + 1}`}
                className={`home-hero-dot${idx === activeSlide ? ' is-active' : ''}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
          </div>

          <div className="home-hero-stats" aria-label="iCost Academy impact">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="home-hero-stat">
                <div className="home-hero-stat-top">
                  <HeroStatIcon type={stat.icon} />
                  <strong>{stat.value}</strong>
                </div>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="page home-page-body">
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
          <span className="eyebrow">About <span className="brand-initial">i</span>Cost Academy</span>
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
      <AiceFeature>
        <ActionLink to="/aice" variant="light">
          Explore AICE™
        </ActionLink>
      </AiceFeature>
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
      </div>
    </main>
  )
}
