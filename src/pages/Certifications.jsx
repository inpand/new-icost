import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Cog, Presentation, Users } from 'lucide-react';
import ProgramEnquiryBanner from '../components/ProgramEnquiryBanner';

import AnimatedStatNumber from '../components/AnimatedStatNumber';
import '../styles/certificationLayout.css';
import '../styles/certifications.css';

const certificationStats = [
  { icon: Award, value: 20, label: 'Years of Founder', detail: 'Industry Experience' },
  { icon: Cog, value: 15, label: 'Manufacturing', detail: 'Commodities' },
  { icon: Presentation, value: 10, label: 'Mechanical', detail: 'Mentorship Batches' },
  { icon: Users, value: 3000, label: 'Professional', detail: 'Community Reach' },
];

export default function Certifications() {
  return (
    <section className="icost-architecture" aria-label="iCost Academy certification program architecture">
      <section
        aria-label="iCost Academy Certifications"
        className="hero-carousel-section hero-carousel-gradient"
        id="hero"
      >
        <div className="carousel-images-container">
          <div
            className="carousel-slide active"
            style={{ backgroundImage: 'url(/assets/images/certification_hero_banner.webp)' }}
          >
            <div className="carousel-overlay"></div>
            <div className="carousel-content container">
              <div className="content-block">
                <span className="eyebrow">Certification Framework</span>
                <h1 className="headline" id="architecture-title">iCost Academy Certifications</h1>
                <p className="description">
                  A structured, mentor-led professional development pathway combining live mentorship, recorded learning, practical assignments, final examinations and competency-based certification.
                </p>
                <div className="hero-cta-pair">
                  <a className="cta-link" href="#programs">
                    Explore certifications <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <ul className="hero-banner-stats" aria-label="iCost Academy highlights">
              {certificationStats.map(({ icon: Icon, value, label, detail }) => (
                <li key={label} aria-label={`${value}+ ${label} ${detail}`}>
                  <div className="stat-value-group" aria-hidden="true">
                    <Icon />
                    <AnimatedStatNumber value={value} />
                  </div>
                  <span className="stat-label">{label}<br />{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
  <main className="wrap container">
    <nav className="page-nav" aria-label="Certification page sections">
      <a href="#pyramid">Pyramid</a><a href="#programs">Programs</a><a href="#eligibility">Eligibility</a><a href="#faq">FAQ</a>
    </nav>
    <section className="pyramid-section" id="pyramid" aria-labelledby="pyramid-heading">
      <h2 id="pyramid-heading">iCost Academy Certification Pyramid</h2>
      <div className="pyramid-layout">
        <figure className="pyramid-art">
          <svg viewBox="0 0 640 465" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="pyramid-title pyramid-desc">
            <title id="pyramid-title">Three levels of iCost Academy certification</title>
            <desc id="pyramid-desc">A three-tier pyramid. Level 1 CEA Associate forms the navy blue foundation. Level 2 CEP Practitioner is the middle tier. Level 3 CEE Expert is the upper tier.</desc>
            <path d="M320 16 L435 172 L205 172 Z" fill="#e0f2fe" stroke="#7bbdf1" strokeWidth="1.2"/>
            <g fill="var(--navy)" textAnchor="middle">
              <text className="pyramid-level" x="320" y="94">LEVEL 3</text>
              <text className="pyramid-abbr" x="320" y="128" fontSize="34">CEE™</text>
              <text className="pyramid-role" x="320" y="152" fontSize="20">Expert</text>
            </g>
            <path d="M196 184 L444 184 L535 307 L105 307 Z" fill="#93c5fd" stroke="#60a5fa" strokeWidth="1.2"/>
            <g fill="var(--navy)" textAnchor="middle">
              <text className="pyramid-level" x="320" y="215">LEVEL 2</text>
              <text className="pyramid-abbr" x="320" y="254" fontSize="40">CEP™</text>
              <text className="pyramid-role" x="320" y="282" fontSize="22">Practitioner</text>
            </g>
            <path d="M96 319 L544 319 L638 446 L2 446 Z" fill="var(--navy)"/>
            <g fill="#FFFFFF" textAnchor="middle">
              <text className="pyramid-level" x="320" y="351">LEVEL 1</text>
              <text className="pyramid-abbr" x="320" y="393" fontSize="44">CEA™</text>
              <text className="pyramid-role" x="320" y="422" fontSize="23">Associate</text>
            </g>
          </svg>
        </figure>
        <div className="competencies" aria-label="Certification competency progression">
          <article className="competency">
            <span className="competency-swatch" aria-hidden="true"></span>
            <div><h3>CEE™ — Cost Engineering Expert</h3><p>Expertise and strategy: advanced technical, beyond-technical and strategic cost engineering competencies. Currently defined for the Mechanical pathway.</p></div>
          </article>
          <article className="competency">
            <span className="competency-swatch" aria-hidden="true"></span>
            <div><h3>CEP™ — Cost Engineering Practitioner</h3><p>Specialization and application: technology-specific expertise in Mechanical, Electronics or Electromechanical cost engineering.</p></div>
          </article>
          <article className="competency">
            <span className="competency-swatch" aria-hidden="true"></span>
            <div><h3>CEA™ — Cost Engineering Associate</h3><p>Foundation and fundamentals: core cost engineering knowledge and practical cost modeling capabilities common to all specializations.</p></div>
          </article>
        </div>
      </div>
    </section>
    <section className="programs" id="programs" aria-labelledby="program-architecture-heading">
      <header className="architecture-heading">
        <h2 id="program-architecture-heading">Certification Program Architecture</h2>
        <p>Progress through professional mentorship programs from foundational knowledge to specialized practice, advanced expertise and AI-enabled execution.</p>
      </header>
      <div className="mentorship-overview" aria-label="Learning format for all current programs">
        <h3>Mentor-led learning. Practical competency.</h3>
        <p>Every current certification and special program — CEA™, CEP™, CEE™ and AICE™ — integrates five complementary components.</p>
        <div className="delivery-grid">
          <div><strong>Live Mentorship</strong><span>Direct guidance and interaction</span></div>
          <div><strong>Recorded Learning</strong><span>Structured lessons and revision</span></div>
          <div><strong>Homework &amp; Assignments</strong><span>Practice and apply your learning</span></div>
          <div><strong>Final Examinations</strong><span>Demonstrate knowledge and skill</span></div>
          <div><strong>Certification</strong><span>Earn credentials through competency</span></div>
        </div>
      </div>
      <section className="stage" aria-labelledby="cea-title">
        <header className="stage-head">
          <div><span className="level">Level 1 · Foundation Mentorship</span><h2 id="cea-title"><span className="code">CEA™</span> — Cost Engineering Associate</h2></div>
          <div className="duration"><strong>30</strong><span>Days</span></div>
        </header>
        <div className="stage-body">
          <p className="summary">A 30-day foundation mentorship program for Mechanical, Electronics and Electromechanical learners, including beginners. Live guidance, recorded lessons and practical assignments progressively build competency for the final examination and certification.</p>
          <div className="foundation-grid">
            <article className="mini"><h3>Cost Engineering Fundamentals</h3><p>Costing and estimation methods, cost control, accounting principles, material, labor, MHR and manufacturing economics.</p></article>
            <article className="mini"><h3>Practical Cost Modeling</h3><p>Sheet metal soft tooling: net and gross weight, nesting, cycle time, laser cutting and CNC bending.</p></article>
            <article className="mini"><h3>Commercial &amp; Strategic Basics</h3><p>Material overhead, ICC, scrap, rejection, SG&amp;A, profit, margin, markup, EXW, TLC, TCO and introductions to DtC, DtV, DFM, value engineering and fact-based negotiation.</p></article>
          </div>
        </div>
        <p className="outcome"><strong>Program outcome:</strong> Develop an independent sheet metal should-cost model and complete a cost breakdown (CBD).</p>
      </section>
      <div className="connector" aria-hidden="true"><span>Choose your specialization</span></div>
      <section className="stage" aria-labelledby="cep-title">
        <header className="stage-head">
          <div><span className="level">Level 2 · Practitioner Mentorship</span><h2 id="cep-title"><span className="code">CEP™</span> — Cost Engineering Practitioner</h2></div>
          <div className="duration"><strong>90</strong><span>Days</span></div>
        </header>
        <div className="stage-body">
          <p className="summary">Three independent specialization pathways. Each is a complete 90-day professional mentorship program combining live guidance, recorded technical learning, homework, practical cost modeling and final examinations.</p>
          <div className="specializations">
            <article className="specialization">
              <div className="spec-code">CEP-ME™</div>
              <h3>Mechanical Cost Engineering</h3>
              <p className="spec-time">90 days · 6 commodity groups</p>
              <ul><li>Sheet metal and stamping</li><li>Machining</li><li>Casting (including die casting)</li><li>Forging</li><li>Plastics</li><li>Welding and fabrication</li></ul>
              <p className="spec-path">Pathway to CEE™ Level 3</p>
            </article>
            <article className="specialization">
              <div className="spec-code">CEP-EL™</div>
              <h3>Electronics Cost Engineering</h3>
              <p className="spec-time">90 days · PCB &amp; PCBA</p>
              <ul><li>PCB fabrication and materials</li><li>PCB stack-up and process costing</li><li>Electronic components and BOM</li><li>SMT and through-hole assembly</li><li>Testing, inspection and final assembly</li></ul>
              <p className="spec-path">Electronics specialization</p>
            </article>
            <article className="specialization">
              <div className="spec-code">CEP-EM™</div>
              <h3>Electromechanical Cost Engineering</h3>
              <p className="spec-time">90 days · LV &amp; HV systems</p>
              <ul><li>Low-voltage and high-voltage wire harnesses</li><li>Wires, cables, connectors and terminals</li><li>Crimping and cable assembly</li><li>Sheet metal and plastic components</li><li>Testing and final assembly</li></ul>
              <p className="spec-path">Electromechanical specialization</p>
            </article>
          </div>
        </div>
        <p className="outcome"><strong>Program outcome:</strong> Develop technology-specific should-cost models using engineering formulas, manufacturing data and cost breakdowns.</p>
      </section>
      <div className="connector" aria-hidden="true"><span>Mechanical pathway only</span></div>
      <section className="stage" aria-labelledby="cee-title">
        <header className="stage-head">
          <div><span className="level">Level 3 · Expert Mentorship · Mechanical</span><h2 id="cee-title"><span className="code">CEE™</span> — Cost Engineering Expert</h2></div>
          <div className="duration"><strong>6</strong><span>Months</span></div>
        </header>
        <div className="stage-body">
          <p className="summary">An integrated six-month advanced mentorship program combining three competency pillars, live expert guidance, recorded learning, industrial assignments and final examinations. Currently defined for the Mechanical specialization pathway only.</p>
          <div className="pillars">
            <article className="pillar"><h3>Advanced Technical</h3><p className="sub">Mechanical commodity mastery</p><ul><li>Advanced modeling across all six mechanical commodities</li><li>Detailed process and cycle-time estimation</li><li>Complex cost breakdowns, validation and industrial cases</li></ul></article>
            <article className="pillar"><h3>Beyond Technical</h3><p className="sub">Advanced Career Mentorship Program</p><ul><li>Professional communication and presentation</li><li>Career development and technical interview readiness</li><li>Stakeholder influence and leadership capabilities</li></ul></article>
            <article className="pillar"><h3>Strategic Cost Engineering</h3><p className="sub">Strategic cost optimization</p><ul><li>Design to Cost (DtC)</li><li>Design to Value (DtV)</li><li>Design for Manufacturing (DFM)</li><li>Value Analysis / Value Engineering (VAVE)</li><li>Fact-Based Negotiation (FBN)</li></ul></article>
          </div>
        </div>
        <p className="outcome"><strong>Program outcome:</strong> Apply advanced technical expertise, strategic cost optimization and professional capabilities to complex industrial cost engineering challenges.</p>
      </section>
      <div className="section-separator"><span>Special Program</span></div>
      <section className="stage special" aria-labelledby="aice-title">
        <header className="stage-head">
          <div><span className="level">Special Program · AI-Enabled Mentorship</span><h2 id="aice-title"><span className="code">AICE™</span> — AI-Enabled Cost Engineering</h2></div>
          <div className="duration"><strong>12</strong><span>Months</span></div>
        </header>
        <div className="stage-body">
          <p className="summary">A one-year professional mentorship program combining structured guidance with hands-on execution to apply AI in cost engineering. Live mentoring, recorded learning, assignments, project reviews and final examinations support competency-based certification.</p>
          <div className="phase-grid">
            <article className="phase"><span className="phase-label">Phase 1 · 6 months</span><h3>Mentorship</h3><p>Build AI-enabled cost engineering capabilities through live mentorship, recorded lessons, workflows, tools, homework and guided practical projects.</p></article>
            <article className="phase"><span className="phase-label">Phase 2 · 6 months</span><h3>Execution</h3><p>Execute AI-assisted cost modeling and automation projects with ongoing mentor guidance, project reviews and final assessment.</p></article>
          </div>
        </div>
        <div className="outcome aice-outcome">
          <p><strong>Program outcome:</strong> Apply AI-enabled methods to practical cost engineering workflows and implementation projects.</p>
          <Link className="action-button aice-explore" to="/aice">
            Explore AICE™ <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="diploma" aria-labelledby="diploma-title">
        <div><h2 id="diploma-title">Professional Diploma in Cost Engineering</h2><p>Future professional diploma program. Curriculum and program details to be announced.</p></div>
        <span className="status">Upcoming</span>
      </section>
    </section>
    {/* Eligibility and assessment policy content is a proposed framework.
         Before launch confirm published prerequisites, pass marks, retake rules,
         assessment timelines, and certificate issuance and revocation rules. */}
    <section className="support-section" id="eligibility" aria-labelledby="eligibility-heading">
      <header className="section-heading"><h2 id="eligibility-heading">Eligibility &amp; Certification Pathways</h2><p>Choose the certification that matches your current competency and professional development goals.</p></header>
      <div className="eligibility-grid">
        <article className="support-card">
          <h3>CEA™ · Foundation</h3>
          <p className="card-sub">Entry point for all three specializations</p>
          <p>Recommended for engineers, cost estimators, sourcing professionals, graduates and others seeking to build cost engineering fundamentals. Beginners without prior cost engineering experience receive structured mentor guidance from the foundation level.</p>
          <div className="entry-rule"><strong>Entry:</strong> No prior iCost certification required.</div>
        </article>
        <article className="support-card">
          <h3>CEP™ · Practitioner</h3>
          <p className="card-sub">Mechanical, Electronics or Electromechanical</p>
          <p>For learners who have developed foundational cost engineering knowledge and want to master a selected manufacturing specialization.</p>
          <div className="entry-rule"><strong>Pathway:</strong> Complete CEA™, then choose CEP-ME™, CEP-EL™ or CEP-EM™.</div>
        </article>
        <article className="support-card">
          <h3>CEE™ · Expert</h3>
          <p className="card-sub">Mechanical specialization only</p>
          <p>For mechanical cost engineering practitioners seeking advanced technical expertise, career development and strategic cost optimization.</p>
          <div className="entry-rule"><strong>Pathway:</strong> Complete CEA™ and CEP-ME™; satisfy Level 3 readiness and assessment requirements.</div>
        </article>
      </div>
      <div className="pathway-map" aria-label="Certification progression">
        <div className="path-origin"><strong>CEA™</strong><span>Common foundation</span></div>
        <div className="path-branch">
          <div className="path-lane"><span>CEP-ME™<small>Mechanical</small></span><b aria-hidden="true">→</b><span className="path-expert">CEE™<small>Expert · Mechanical</small></span></div>
          <div className="path-lane"><span>CEP-EL™<small>Electronics</small></span><span className="path-end">Practitioner pathway</span></div>
          <div className="path-lane"><span>CEP-EM™<small>Electromechanical</small></span><span className="path-end">Practitioner pathway</span></div>
        </div>
      </div>
      <div className="two-grid compact">
        <article className="support-card"><h3>AICE™ · Special Program</h3><p>Designed for professionals interested in applying AI to engineering, cost modeling and workflow automation. Admission criteria and readiness requirements are to be confirmed.</p></article>
        <article className="support-card"><h3>Professional Diploma · Upcoming</h3><p>Eligibility, curriculum, duration and admission requirements will be announced when the diploma program is finalized.</p></article>
      </div>
      <p className="policy-note"><strong>Eligibility policy:</strong> The above represents the proposed progression framework. Any experience-based admission, exemptions, required qualifications or equivalence policy must be confirmed by iCost Academy before enrollment.</p>
    </section>
    <section className="support-section" id="faq" aria-labelledby="faq-heading">
      <header className="section-heading"><h2 id="faq-heading">Frequently Asked Questions</h2></header>
      <div className="faq-list">
        <details><summary>Which certification should I start with?</summary><p>CEA™ is the common foundation for Mechanical, Electronics and Electromechanical cost engineers. It covers fundamental costing principles and practical sheet metal soft-tooling cost modeling.</p></details>
        <details><summary>Do I need to complete all three Level 2 specializations?</summary><p>No. Select the 90-day specialization that aligns with your professional role or career goal: CEP-ME™, CEP-EL™ or CEP-EM™.</p></details>
        <details><summary>Can electronics and electromechanical learners join Level 3?</summary><p>CEE™ is currently defined only for the Mechanical specialization. Level 3 electronics and electromechanical programs have not been established.</p></details>
        <details><summary>Are the programs live or recorded?</summary><p>All current programs—CEA™, CEP™, CEE™ and AICE™—are professional mentorship programs that combine scheduled live mentoring, recorded lessons, homework and practical assignments, final examinations and competency-based certification. Batch-specific schedules will be communicated for the selected program.</p></details>
        <details><summary>Can beginners join without cost engineering experience?</summary><p>Yes. CEA™ is designed as a common foundation. Beginners can build competency step by step through live mentorship, recorded explanations, practical assignments and mentor feedback before progressing to a specialization.</p></details>
        <details><summary>Will I receive calculators and cost-model templates?</summary><p>Learning resources are aligned to each program, including applicable engineering calculators, formula libraries, practical exercises and cost breakdown templates.</p></details>
        <details><summary>Is attending live sessions or completing recorded videos enough to earn certification?</summary><p>No. Live and recorded learning prepares students for competency assessment. Learners must complete the prescribed homework, final examinations, practical submissions and evaluation requirements to earn certification.</p></details>
        <details><summary>Can I retake an assessment if I do not pass?</summary><p>Retake rules, submission deadlines, pass criteria and any applicable charges will be stated in the final assessment policy before enrollment.</p></details>
        <details><summary>How can an employer verify my certificate?</summary><p>The planned verification service will use a unique certificate ID or QR-linked verification page. Live verification will become available when the official credential registry is connected.</p></details>
        <details><summary>Is AICE™ an additional certification level?</summary><p>No. AICE™ is a separate 12-month professional mentorship program comprising six months of structured mentorship and six months of guided execution. It includes live guidance, recorded learning, assignments, final examination and project evaluation. It is not Level 4.</p></details>
        <details><summary>When will the Professional Diploma be available?</summary><p>The Professional Diploma in Cost Engineering is upcoming. Curriculum, duration, eligibility and launch information will be announced separately.</p></details>
        <details><summary>How do I pay and access my learning materials?</summary><p>Program fees, available one-time or installment options, access conditions and batch dates will be displayed during enrollment. Student access will be activated according to the published payment and enrollment terms.</p></details>
        <details><summary>Who awards the certification?</summary><p>The certifications are awarded by iCost Academy, School of Cost Engineering, according to its own published assessment requirements. No external accreditation or recognition is represented here.</p></details>
      </div>
    </section>
    </main>
    <div className="container certification-enquiry-banner">
      <ProgramEnquiryBanner>
        <Link className="light v6-btn-cta" to="/contact" state={{ category: "Certification Enquiry" }}>
          Request program details <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </ProgramEnquiryBanner>
    </div>
    </section>
  );
}
