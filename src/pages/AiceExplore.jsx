import '../styles/aiceExplore.css'
import { useState, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'

const ADVANTAGE_CARDS = [
  {
    num: '01',
    title: 'From Research to Intelligence',
    body: 'Turn fragmented information into traceable cost drivers.',
  },
  {
    num: '02',
    title: 'From Static Estimates to Predictive Insight',
    body: 'Compare bottom-up, parametric and scenario-based models.',
  },
  {
    num: '03',
    title: 'From Isolated Models to Connected Decisions',
    body: 'Connect product, process and lifecycle data with human review.',
  },
]

const WHO_SHOULD_JOIN = [
  {
    num: '01',
    title: 'Cost Engineers & Estimators',
    body: 'Develop AI-assisted costing and validation workflows.',
  },
  {
    num: '02',
    title: 'Sourcing & Procurement',
    body: 'Strengthen quotation analysis and negotiation preparation.',
  },
  {
    num: '03',
    title: 'Design & Manufacturing',
    body: 'Explore cost drivers, process alternatives and value improvement.',
  },
]

const CURRICULUM_TRACKS = [
  {
    num: '01',
    title: 'AI Fluency & Trusted Data',
    modules: [
      {
        code: 'M01',
        title: 'AI, ML & Generative AI Fundamentals',
        desc: 'Supervised and unsupervised learning, LLMs, multimodal models, inference limitations and task selection.',
        output: 'AI use-case and risk matrix',
      },
      {
        code: 'M02',
        title: 'Prompt Engineering & Structured Outputs',
        desc: 'Context, constraints, examples, structured JSON outputs, evaluation and reusable prompt patterns.',
        output: 'Tested prompt library',
      },
      {
        code: 'M03',
        title: 'Cost Data Engineering & Analytics',
        desc: 'Data extraction, units, normalisation, missing values, provenance, SQL and spreadsheet analytics.',
        output: 'Clean cost-driver dataset',
      },
      {
        code: 'M04',
        title: 'Multimodal Drawing, Specification & BOM Intelligence',
        desc: 'Extract attributes from authorised documents, images and tables; verify tolerances, revisions and quantities.',
        output: 'Verified feature and BOM register',
      },
      {
        code: 'M05',
        title: 'Knowledge Systems & Retrieval-Augmented Generation (RAG)',
        desc: 'Document retrieval, embeddings, metadata, citations, access control and retrieval evaluation.',
        output: 'Grounded technical knowledge assistant',
      },
    ],
  },
  {
    num: '02',
    title: 'Advanced Manufacturing & Costing',
    modules: [
      {
        code: 'M06',
        title: 'Advanced Manufacturing Intelligence',
        desc: 'Process selection, additive and hybrid manufacturing, robotics, automation, utilisation, yield and energy drivers.',
        output: 'Process comparison and cost-driver brief',
      },
      {
        code: 'M07',
        title: 'AI-Enabled Bottom-Up Should-Costing',
        desc: 'Material, labour, machine rates, cycle time, tooling, overhead and profit; reconcile with independent calculations.',
        output: 'Auditable should-cost model',
      },
      {
        code: 'M08',
        title: 'Parametric Costing & Machine Learning',
        desc: 'Regression, feature engineering, train/test separation, baseline comparison and error metrics.',
        output: 'Validated parametric estimate',
      },
      {
        code: 'M09',
        title: 'Predictive Cost Analytics & Uncertainty',
        desc: 'Forecasting, scenario analysis, sensitivity, Monte Carlo concepts and prediction intervals.',
        output: 'Cost risk and scenario dashboard',
      },
      {
        code: 'M10',
        title: 'Digital Thread & Lifecycle Cost Intelligence',
        desc: 'Connect revision-controlled requirements, CAD/BOM, process plans, PLM, ERP and MES data; track cost changes.',
        output: 'Lifecycle cost traceability map',
      },
    ],
  },
  {
    num: '03',
    title: 'Connected Operations & Commercial Intelligence',
    modules: [
      {
        code: 'M11',
        title: 'Digital Twins & Manufacturing Simulation',
        desc: 'Distinguish simulation from connected twins; explore process scenarios, calibration, throughput and resource economics.',
        output: 'Illustrative simulation-based cost study',
      },
      {
        code: 'M12',
        title: 'Total Cost & Sustainability Intelligence',
        desc: 'Landed and lifecycle cost, logistics, energy, carbon assumptions and trade-offs; distinguish measured and estimated data.',
        output: 'Total-cost scenario model',
      },
      {
        code: 'M13',
        title: 'AI Supplier & Market Intelligence',
        desc: 'Normalise quotations, benchmark authorised data, identify gaps and document source dates and confidence.',
        output: 'Supplier comparison matrix',
      },
      {
        code: 'M14',
        title: 'AI-Enabled Design-to-Cost, DtV & VAVE',
        desc: 'Functional analysis, DFMA, alternative generation, feasibility screening and value trade-offs.',
        output: 'Prioritised value opportunity register',
      },
      {
        code: 'M15',
        title: 'AI-Enabled Fact-Based Negotiation',
        desc: 'Evidence packs, cost gap analysis, BATNA/WATNA, scenario preparation and human-led negotiation.',
        output: 'Negotiation preparation pack',
      },
    ],
  },
  {
    num: '04',
    title: 'Automation, Enterprise AI & Capstone',
    modules: [
      {
        code: 'M16',
        title: 'Cost Modelling Automation & Low-Code Workflows',
        desc: 'Spreadsheet automation, Python concepts, APIs, validation tests, exception handling and repeatable pipelines.',
        output: 'Tested automated calculator',
      },
      {
        code: 'M17',
        title: 'Agentic AI, Copilots & Tool Integration',
        desc: 'Bounded agents, tool calling, orchestration, human approval, permissions and Model Context Protocol concepts.',
        output: 'Sandbox costing copilot prototype',
      },
      {
        code: 'M18',
        title: 'Enterprise AI Architecture & Deployment',
        desc: 'Integration patterns, identity, access, model selection, monitoring, version control, LLMOps and adoption planning.',
        output: 'Enterprise deployment blueprint',
      },
      {
        code: 'M19',
        title: 'Responsible AI, Security & Model Assurance',
        desc: 'Confidentiality, prompt injection, IP, bias, hallucination, audit trails and risk-based controls; NIST AI RMF and ISO/IEC 42001 concepts.',
        output: 'AI governance and evaluation checklist',
      },
      {
        code: 'M20',
        title: 'Industrial Capstone & Business Impact',
        desc: 'Integrate a selected workflow, benchmark against manual baseline, quantify error and time, document limitations and present findings.',
        output: 'Validated prototype and business case',
      },
    ],
  },
]

const APPLICATION_CARDS = [
  {
    tag: 'RESEARCH',
    title: 'AI Research & Intelligence',
    body: 'Accelerate technical research and cost-driver identification with source verification.',
  },
  {
    tag: 'MODELLING',
    title: 'AI-Enabled Should-Costing',
    body: 'Develop, challenge and validate structured cost models.',
  },
  {
    tag: 'DATA',
    title: 'AI Data Analytics',
    body: 'Extract, organise, analyse and interpret cost information.',
  },
  {
    tag: 'COMMERCIAL',
    title: 'AI Supplier Intelligence',
    body: 'Evaluate quotations, identify cost gaps and prepare negotiations.',
  },
  {
    tag: 'VALUE',
    title: 'AI Value Engineering',
    body: 'Identify and evaluate cost optimisation and value improvement opportunities.',
  },
  {
    tag: 'AUTOMATION',
    title: 'AI Workflow Automation',
    body: 'Develop reusable calculators, intelligent assistants and tested workflows.',
  },
]

const MEMBERSHIP_TIMELINE = [
  {
    tag: 'DAYS 1–30',
    title: 'AI Foundation',
    body: 'AI fundamentals, prompt design, trusted data and knowledge retrieval.',
  },
  {
    tag: 'DAYS 31–90',
    title: 'Applied Mentorship',
    body: 'Advanced manufacturing, costing, predictive analytics, digital thread and commercial intelligence.',
  },
  {
    tag: 'DAYS 91–180',
    title: 'Advanced Application',
    body: 'Digital twins, automation, agents, enterprise governance and capstone.',
  },
  {
    tag: 'MONTHS 7–12',
    title: 'Continuous Membership',
    body: 'Proposed masterclasses, updated resources and community learning.',
  },
]

const MEMBERSHIP_BENEFITS = [
  {
    tag: 'LEARN',
    title: 'Live Mentorship & Masterclasses',
    body: 'Structured sessions and practical exercises.',
  },
  {
    tag: 'BUILD',
    title: 'Templates & Prompt Library',
    body: 'Reusable prompts, calculators, models and workflows.',
  },
  {
    tag: 'CONNECT',
    title: 'Professional Community',
    body: 'Peer discussion, case studies and tool demonstrations.',
  },
]

const FAQS = [
  {
    q: 'Do I need coding experience?',
    a: 'No coding is proposed for entry-level modules; advanced automation may introduce optional scripting.',
  },
  {
    q: 'Is AI a replacement for Cost Engineers?',
    a: 'No. Engineering judgment and validation remain essential.',
  },
  {
    q: 'Is membership open now?',
    a: 'The founding cohort is proposed. Submit an enquiry for confirmed launch details.',
  },
  {
    q: 'Are AI tool subscriptions included?',
    a: 'Tool requirements and any separate subscription costs will be confirmed before enrolment.',
  },
  {
    q: 'Will I receive certification?',
    a: 'AI-specific competency certification is proposed, subject to approval and assessment.',
  },
  {
    q: 'Can my employer sponsor me?',
    a: 'Contact the Academy to discuss sponsorship and team options.',
  },
  {
    q: 'Can I use company data?',
    a: 'Only with authorisation and approved tools; use synthetic or anonymised examples otherwise.',
  },
  {
    q: 'Will I learn digital twins and digital threads?',
    a: 'Yes, the proposed syllabus covers lifecycle data traceability and illustrative simulation-based costing. Production twin deployment is not promised.',
  },
  {
    q: 'Is this an accredited international qualification?',
    a: 'The syllabus is enterprise-oriented and references recognised governance concepts. No external accreditation or standards certification is claimed.',
  },
]

const INTEREST_OPTIONS = [
  'Should-costing',
  'Supplier intelligence',
  'VAVE & design',
  'Automation & copilots',
  'Corporate team',
  'Predictive analytics & ML',
  'Digital thread & digital twin',
  'Enterprise AI & governance',
]

export default function AiceExplore() {
  const page = useRef(null)
  useLayoutEffect(() => {
    const header = document.querySelector('.site-header')
    if (!header) return
    const observer = new ResizeObserver(() => {
      page.current?.style.setProperty('--site-header-height', header.offsetHeight + 'px')
    })
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  const [form, setForm] = useState({
    name: '',
    email: '',
    interest: 'Should-costing',
    goals: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `AICE™ / iCost AI Founding Cohort Enquiry — ${form.name}`
    )
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPrimary interest: ${form.interest}\n\nExperience and learning goals:\n${form.goals}`
    )
    window.location.href = `mailto:support@icostacademy.com?subject=${subject}&body=${body}`
  }

  return (
    <main ref={page} id="aice-explore" className="icost-ai-page">
      <section className="iai-hero-section">
        <div className="iai-container">
          <div className="iai-hero-content">
            <span className="iai-hero-eyebrow">
              <span className="brand-initial">i</span>Cost AI · Flagship Professional Membership
            </span>
            <h1 className="iai-hero-heading">
              Engineer cost intelligence.<br />
              <span className="iai-hero-accent">Lead the AI transformation.</span>
            </h1>
            <p className="iai-hero-desc">
              Move beyond prompts. Build auditable cost models, connected
              manufacturing intelligence and intelligent workflows that support
              real business decisions.
            </p>
            <div className="iai-hero-ctas">
              <a href="#iai-apply" className="iai-btn-primary">
                Join founding cohort priority list <ArrowIcon />
              </a>
              <a href="#iai-curriculum" className="iai-btn-secondary">
                Explore the syllabus <ArrowIcon />
              </a>
            </div>
            <p className="iai-hero-note">
              Proposed founding cohort · Launch schedule and membership terms to
              be confirmed.
            </p>
          </div>
        </div>
      </section>

      <div className="iai-container iai-overview">
        <aside
          className="iai-hero-panel"
          aria-labelledby="iai-overview-title"
        >
          <span className="iai-overview-eyebrow">
            Your next professional advantage
          </span>
          <h2 className="iai-panel-heading" id="iai-overview-title">
            From cost engineer to AI-enabled decision maker.
          </h2>
          <div className="iai-metrics-grid">
            <div className="iai-metric">
              <strong>20</strong>
              <span>Integrated modules</span>
            </div>
            <div className="iai-metric">
              <strong>6 months</strong>
              <span>Structured mentorship</span>
            </div>
            <div className="iai-metric">
              <strong>12 months</strong>
              <span>Proposed membership</span>
            </div>
          </div>
          <p className="iai-tech-stack">
            Generative AI · Machine Learning · Digital Thread · Digital Twin ·
            Agentic AI · Advanced Costing
          </p>
          <p className="iai-overview-closing">
            Think Engineering. Work with AI. Create Value.
          </p>
        </aside>
      </div>

      <nav className="iai-section-nav" aria-label="iCost AI page sections">
        <div className="iai-container iai-section-nav-inner">
          <a href="#iai-why">Why iCost AI</a>
          <a href="#iai-curriculum">Curriculum</a>
          <a href="#iai-applications">Applications</a>
          <a href="#iai-membership">Membership</a>
          <a href="#iai-faq">FAQs</a>
          <a href="#iai-apply" className="iai-nav-cta">Enquire Now</a>
        </div>
      </nav>

      <section id="iai-why" className="iai-section">
        <div className="iai-container">
          <div className="iai-section-head">
            <span className="iai-eyebrow">THE COMPETITIVE ADVANTAGE</span>
            <h2 className="iai-section-heading">The advantage is not AI alone.</h2>
            <p>
              It is the ability to combine AI with engineering judgment, trusted
              data and commercial expertise.
            </p>
          </div>
          <div className="iai-cards-grid iai-cards-3">
            {ADVANTAGE_CARDS.map((card) => (
              <article key={card.num} className="iai-card">
                <span className="iai-card-num">{card.num}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>

          <div className="iai-subsection">
            <h2 className="iai-section-heading">Who should join?</h2>
            <div className="iai-cards-grid iai-cards-3">
              {WHO_SHOULD_JOIN.map((card) => (
                <article key={card.num} className="iai-card">
                  <span className="iai-card-num">{card.num}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
            <p className="iai-note">
              Foundational engineering and costing knowledge is recommended.
              Candidates new to costing can explore the{' '}
              <Link to="/programs">foundation programs</Link>.
            </p>
          </div>
        </div>
      </section>

      <section id="iai-curriculum" className="iai-section iai-section--alt">
        <div className="iai-container">
          <div className="iai-section-head">
            <span className="iai-eyebrow">20 MODULES · 4 TRACKS</span>
            <h2 className="iai-section-heading">Four integrated learning tracks.</h2>
            <p>
              An enterprise-oriented syllabus spanning foundational AI, advanced
              costing, connected manufacturing and responsible deployment.
              Practical work uses authorised or synthetic data.
            </p>
          </div>

          <div className="iai-tracks-stack">
            {CURRICULUM_TRACKS.map((track) => (
              <div key={track.num} className="iai-track">
                <div className="iai-track-header">
                  <span className="iai-track-label">TRACK {track.num}</span>
                  <h3>{track.title}</h3>
                </div>
                <div className="iai-module-grid">
                  {track.modules.map((mod) => (
                    <article key={mod.code} className="iai-module-card">
                      <span className="iai-card-num">{mod.code}</span>
                      <h4>{mod.title}</h4>
                      <p>{mod.desc}</p>
                      <div className="iai-module-output">
                        <b>Practical output</b>
                        <span>{mod.output}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="iai-applications" className="iai-section">
        <div className="iai-container">
          <div className="iai-section-head">
            <span className="iai-eyebrow">WHAT YOU WILL BUILD</span>
            <h2 className="iai-section-heading">What will you be able to do with AI?</h2>
            <p>
              Build transferable AI capabilities across cost engineering
              workflows. Commodity-specific specialisation is outside the
              initial proposed scope.
            </p>
          </div>
          <div className="iai-cards-grid iai-cards-3">
            {APPLICATION_CARDS.map((card) => (
              <article key={card.tag} className="iai-card">
                <span className="iai-card-num">{card.tag}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="iai-membership" className="iai-section iai-section--alt">
        <div className="iai-container">
          <div className="iai-section-head">
            <span className="iai-eyebrow">MEMBERSHIP STRUCTURE</span>
            <h2 className="iai-section-heading">One membership. Continuous development.</h2>
            <p>
              Proposed AI Professional membership for the founding cohort. One
              offering at launch, with future tiers subject to demand.
            </p>
          </div>
          <div className="iai-cards-grid iai-cards-4">
            {MEMBERSHIP_TIMELINE.map((item) => (
              <article key={item.tag} className="iai-card">
                <span className="iai-card-num">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div className="iai-subsection">
            <h3 className="iai-subsection-heading">Proposed membership benefits</h3>
            <div className="iai-cards-grid iai-cards-3">
              {MEMBERSHIP_BENEFITS.map((item) => (
                <article key={item.tag} className="iai-card">
                  <span className="iai-card-num">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <p className="iai-note">
              Annual renewal, session frequency, access rights, fees and
              third-party tool costs will be confirmed before paid enrolment. No
              lifetime access is promised.
            </p>
          </div>
        </div>
      </section>

      <section id="iai-validation" className="iai-section iai-section--dark">
        <div className="iai-container iai-dark-inner">
          <span className="iai-eyebrow iai-eyebrow--light">
            COMPETENCY VALIDATION
          </span>
          <h2 className="iai-section-heading">Demonstrate competency, not just AI usage.</h2>
          <p>
            Build an end-to-end costing solution using authorised or synthetic
            data. Document assumptions, source provenance, formula tests,
            comparison with independent calculations and human sign-off.
          </p>
          <p>
            AI-specific certification is proposed and subject to separate
            assessment requirements and approval. Do not upload confidential
            drawings, quotations or company data to unapproved AI services.
          </p>
          <Link to="/certifications" className="iai-dark-cta">
            Explore certification framework <ArrowIcon />
          </Link>
        </div>
      </section>

      <section id="iai-faq" className="iai-section">
        <div className="iai-container">
          <div className="iai-section-head">
            <span className="iai-eyebrow">COMMON QUESTIONS</span>
            <h2 className="iai-section-heading">AI membership FAQs</h2>
          </div>
          <div className="iai-faq-grid">
            {FAQS.map((item) => (
              <details key={item.q} className="iai-faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="iai-apply" className="iai-section iai-section--alt">
        <div className="iai-container">
          <span className="iai-eyebrow">FOUNDING COHORT</span>
          <h2 className="iai-section-heading">Become a founding member</h2>
          <div className="iai-apply-grid">
            <div className="iai-apply-desc">
              <p>
                Register your interest in iCost AI Professional. Share your
                background and preferred application area to request membership
                details.
              </p>
              <p className="iai-apply-note">
                This is an enquiry, not a confirmed admission or payment
                commitment.
              </p>
              <article className="iai-card iai-apply-card">
                <span className="iai-card-num">CONTINUOUS LEARNING</span>
                <h3>Built for professional evolution.</h3>
                <p>
                  Proposed updates, masterclasses and new use cases as industrial
                  AI practices mature.
                </p>
              </article>
            </div>

            <form className="iai-form" onSubmit={handleSubmit}>
              <label>
                <span>Name</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                />
              </label>
              <label>
                <span>Primary interest</span>
                <select
                  value={form.interest}
                  onChange={(e) =>
                    setForm({ ...form, interest: e.target.value })
                  }
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Experience and learning goals</span>
                <textarea
                  rows={4}
                  value={form.goals}
                  onChange={(e) => setForm({ ...form, goals: e.target.value })}
                  placeholder="Share your background and what you want to achieve"
                />
              </label>
              <button type="submit" className="iai-submit-btn">
                Prepare membership enquiry <ArrowIcon />
              </button>
              <p className="iai-note">
                Opens your email application. Send the prepared message to complete
                your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
