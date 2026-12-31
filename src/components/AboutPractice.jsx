import { BookOpen, Settings, Layers, ShieldCheck, Factory, TrendingUp, Target, Briefcase, ClipboardCheck } from 'lucide-react'
import '../styles/aboutPractice.css'

const learningSteps = [
  { title: 'Learn', description: 'Build the fundamentals', icon: BookOpen },
  { title: 'Apply', description: 'Use real engineering cases', icon: Settings },
  { title: 'Practice', description: 'Develop and refine models', icon: Layers },
  { title: 'Validate', description: 'Defend results with rationale', icon: ShieldCheck },
];

const mentorshipCards = [
  {
    image: 'mechanical-should-cost.jpeg',
    label: 'Cost Engineering',
    title: 'Mechanical Should-Cost Modeling',
    description: 'Develop bottom-up cost models using material, manufacturing processes, cycle times, tooling and overhead economics.',
    icon: Settings,
  },
  {
    image: 'pcb-pcba-should-cost.webp',
    label: 'Electronics Costing',
    title: 'PCB & PCBA Should-Cost Modeling',
    description: 'Analyze PCB fabrication, electronic component BOMs, SMT and THT assembly, testing and manufacturing costs.',
    icon: Layers,
  },
  {
    image: 'design-to-cost-dfma.webp',
    label: 'Design Optimization',
    title: 'Design-to-Cost & DFMA',
    description: 'Evaluate design alternatives, material selection and manufacturing feasibility against cost and functional requirements.',
    icon: Factory,
  },
  {
    image: 'value-engineering-vave.webp',
    label: 'Value Creation',
    title: 'VAVE & DtV (Design to Value)',
    description: 'Identify value improvement opportunities through functional analysis, product teardown and engineering optimization.',
    icon: Target,
  },
  {
    image: 'fact-based-negotiation.webp',
    label: 'Commercial Excellence',
    title: 'Fact-Based Negotiation',
    description: 'Translate should-cost insights into supplier cost evaluation, negotiation strategies and informed sourcing decisions.',
    icon: Briefcase,
  },
  {
    image: 'technical-cost-model-review.jpeg',
    label: 'Competency Validation',
    title: 'Technical Cost Model Review',
    description: 'Validate manufacturing assumptions, calculation logic, cost drivers and analytical accuracy through technical feedback.',
    icon: ClipboardCheck,
  },
];

export default function AboutPractice() {
  return (
    <>
      <section className="section about-impact" id="industry-impact" aria-labelledby="industry-impact-title">
        <div className="about-profile-inner">
          <header className="about-section-head">
            <span className="about-profile-label">The change we want to bring</span>
            <h2 id="industry-impact-title" style={{ color: '#ffffff' }}>Advancing the practice of Cost &amp; Value Engineering.</h2>
            <p className="about-impact-lead">Our ambition is to help industry move from isolated costing activities toward informed, repeatable and cross-functional decision-making.</p>
          </header>
          <div className="about-impact-grid">
            <article className="about-impact-card">
              <span className="about-impact-before">From price-focused decisions</span>
              <h3>Cost intelligence</h3>
              <p>Understand cost drivers and evaluate supplier quotations using evidence.</p>
            </article>
            <article className="about-impact-card">
              <span className="about-impact-before">From late-stage cost reduction</span>
              <h3>Early value creation</h3>
              <p>Integrate cost and value thinking into design and manufacturing decisions.</p>
            </article>
            <article className="about-impact-card">
              <span className="about-impact-before">From individual expertise</span>
              <h3>Organizational capability</h3>
              <p>Build repeatable methods and develop specialist teams.</p>
            </article>
            <article className="about-impact-card">
              <span className="about-impact-before">From course completion</span>
              <h3>Demonstrated competency</h3>
              <p>Develop and validate the ability to apply knowledge independently.</p>
            </article>
          </div>
          <p className="about-impact-summary">Better engineering decisions · Stronger commercial judgment · Sustainable value creation</p>
        </div>
      </section>

      <section className="section about-values" id="core-values" aria-labelledby="core-values-title">
        <div className="about-profile-inner">
          <header className="about-section-head">
            <span className="about-profile-label">Our technical expertise</span>
            <h2 id="core-values-title">Technical depth. Commercial relevance.</h2>
            <p>Our disciplines connect manufacturing fundamentals with the decisions that shape product economics.</p>
          </header>
          <div className="about-values-grid">
            <article className="about-value-card">
              <div className="about-value-icon-wrap"><Factory size={20} aria-hidden="true" /></div>
              <h3>Manufacturing &amp; Should-Costing</h3>
              <p>Mechanical manufacturing, PCB &amp; PCBA, electromechanical products and wiring harnesses; bottom-up cost models, process economics and cost drivers.</p>
            </article>
            <article className="about-value-card">
              <div className="about-value-icon-wrap"><Settings size={20} aria-hidden="true" /></div>
              <h3>Design &amp; Value Engineering</h3>
              <p>Design for Manufacture and Assembly (DFMA), Design-to-Cost, Design-to-Value and Value Analysis / Value Engineering (VA/VE).</p>
            </article>
            <article className="about-value-card">
              <div className="about-value-icon-wrap"><TrendingUp size={20} aria-hidden="true" /></div>
              <h3>Commercial &amp; Strategic Sourcing</h3>
              <p>Supplier cost breakdown analysis, fact-based negotiation, total cost of ownership and technical-commercial decision support.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section about-professional-approach" id="approach" aria-labelledby="approach-title">
        <div className="about-profile-inner about-identity-grid">
          <div className="about-identity-copy">
            <span className="about-profile-label">Our professional approach</span>
            <h2 id="approach-title">Learning built around real engineering work.</h2>
            <p>Our approach emphasizes industrial drawings, manufacturing process parameters, cost breakdowns, practical calculations and technical feedback. Professionals learn to explain and defend their assumptions, not merely reproduce a calculation.</p>
            <ol className="about-model-steps">
              {learningSteps.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <Icon size={22} aria-hidden="true" />
                  <strong>{title}</strong>
                  <small>{description}</small>
                </li>
              ))}
            </ol>
            <p>Industry-led mentorship supports the transition from guided exercises to independent problem-solving.</p>
          </div>
          <figure className="about-approach-photo">
            <img
              src="/assets/images/about-professional-approach.webp"
              alt="Illustrative electronics engineer reviewing a PCB layout and component cost spreadsheet with circuit boards on an industrial workbench"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="section about-mentorship" id="mentorship" aria-labelledby="mentorship-title">
        <div className="about-profile-inner">
          <header className="about-section-head">
            <span className="about-profile-label">Applied Engineering &amp; Professional Mentorship</span>
            <h2 id="mentorship-title">Engineering knowledge in action.</h2>
            <p>Transform technical knowledge into practical competency through industry-led mentorship, engineering case studies and applied problem-solving.</p>
          </header>
          <div className="about-values-grid">
            {mentorshipCards.map(({ image, label, title, description, icon: Icon }) => (
              <article className="about-mentorship-card" key={image}>
                <img loading="lazy" src={`/assets/images/about-mentorship-${image}`} alt="" />
                <div className="about-mentorship-copy">
                  <div className="about-mentorship-label">
                    <Icon size={18} aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="about-mentorship-tagline">From guided learning to independent professional capability.</p>
        </div>
      </section>
    </>
  )
}
