import React from 'react'
import {Link} from 'react-router-dom'
export function Header(){return (<header className="site-header">
<div className="header-inner"><Link to="/"  className="brand" aria-label="iCost Academy home" >

            <svg
              viewBox="0 37 500 93"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              className="academy-nav-logo-img"
            >
              <defs>
                <image id="academy-header-logo" href="/icost_academy_logo_horizontal_v3(1).png" width="500" height="167" />
              </defs>
              <svg width="211" height="167" viewBox="0 0 211 167" overflow="hidden">
                <use href="#academy-header-logo" />
              </svg>
              <svg x="211" y="47" width="289" height="33" viewBox="211 52 289 33" overflow="hidden">
                <use href="#academy-header-logo" />
              </svg>
              <line x1="211" y1="86" x2="497" y2="86" stroke="#008cff" vectorEffect="non-scaling-stroke" />
              <text x="354" y="109" textAnchor="middle" fill="#071d49" fontFamily="Georgia, serif" fontSize="20" fontWeight="700">
                School of Cost Engineering
              </text>
            </svg>
          </Link><button className="mobile-menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg><span>Menu</span></button>
<nav id="main-nav" aria-label="Main navigation"><Link to="/"  className="" >Home</Link><Link to="/about"  className="" >About</Link>
<div className="nav-drop"><Link to="/services" className="nav-parent"  >Services</Link><button type="button" className="drop-toggle" aria-label="Services menu" aria-expanded="false"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg></button>
<div className="dropdown"><Link to="/services" className="drop-overview"  >Overview <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/programs"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6l9-4 9 4-9 4-9-4z M6 8v7c4 3 8 3 12 0V8 M21 7v8"/></svg></div>
<div><strong>Programs</strong><span>Individual learning</span></div></Link><Link to="/certifications"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M8 14l-2 7 6-3 6 3-2-7 M10 9l1.5 1.5L15 7"/></svg></div>
<div><strong>Certifications</strong><span>Professional qualifications</span></div></Link><Link to="/corporate"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 21V3h16v18 M2 21h20 M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-6h4v6"/></svg></div>
<div><strong>Corporate Solutions</strong><span>Enterprise capability and talent support</span></div></Link><Link to="/costdex"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M5 3h14v18H5z M8 7h8 M8 12h2m4 0h2m-8 4h2m4 0h2"/></svg></div>
<div><strong>CostDEX</strong><span>Professional should-costing services</span></div></Link></div></div>
<div className="nav-drop"><Link to="/ecosystem" className="nav-parent"  >iCost Ecosystem</Link><button type="button" className="drop-toggle" aria-label="iCost Ecosystem menu" aria-expanded="false"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg></button>
<div className="dropdown"><Link to="/ecosystem" className="drop-overview"  >Overview <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/icostai"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M5 3h14v18H5z M8 7h8 M8 12h2m4 0h2m-8 4h2m4 0h2"/></svg></div>
<div><strong>iCost AI</strong><span>Product should-cost estimation tool</span></div></Link><Link to="/gpt"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 4h18v13H9l-6 4z M7 9h10m-10 4h6"/></svg></div>
<div><strong>iCostGPT</strong><span>Conversational engineering intelligence</span></div></Link><Link to="/knowledge-hub"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 4h4v16H3z M9 4h4v16H9z M15 5l4-1 4 15-4 1z"/></svg></div>
<div><strong>iCost Knowledge Hub</strong><span>Technical resources and insights</span></div></Link><Link to="/talent"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M2 12a3 3 0 0 0 0-6m20 6a3 3 0 0 0 0-6"/></svg></div>
<div><strong>iCost Talent Connect</strong><span>Career and talent connections</span></div></Link></div></div><Link to="/contact"  className="" >Contact</Link><Link to="/faq"  className="" >FAQ</Link><Link to="/login" className="member-button"  ><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-2a8 8 0 0 1 16 0v2"/></svg> Member Login</Link></nav></div></header>)}
export function Footer(){return (<footer className="site-footer">
<div className="footer-inner">
<div className="footer-brand"><Link to="/"  className="brand" aria-label="iCost Academy home" >

              <svg viewBox="0 0 3914 1990" aria-hidden="true">
                <svg width="3914" height="1690" viewBox="0 0 3914 1690" overflow="hidden">
                  <image href="/icost_academy_logo_client_final.png" width="3914" height="1990" />
                </svg>
                <text x="1957" y="1935" textAnchor="middle" fill="#071d49" fontFamily="Georgia, serif" fontSize="250" fontWeight="700">
                  School of Cost Engineering
                </text>
              </svg>
            </Link>
<p>Empowering Cost Engineers</p>
<p>Professional learning, competency development and industry-focused engineering solutions.</p><Link to="/contact" className="link"  >Connect with iCost Academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div>
<div className="footer-group">
<h3>Academy</h3><Link to="/"  className="" >Home</Link><Link to="/about"  className="" >About iCost Academy</Link><Link to="/success"  className="" >Student Success Stories</Link><Link to="/contact"  className="" >Contact</Link><Link to="/faq"  className="" >FAQ</Link></div>
<div className="footer-group">
<h3>Services</h3><Link to="/programs"  className="" >Programs</Link><Link to="/certifications"  className="" >Certifications</Link><Link to="/corporate"  className="" >Corporate Solutions</Link><Link to="/costdex"  className="" >CostDEX</Link></div>
<div className="footer-group">
<h3>iCost Ecosystem</h3><Link to="/icostai"  className="" >iCost AI</Link><Link to="/gpt"  className="" >iCostGPT</Link><Link to="/knowledge-hub"  className="" >iCost Knowledge Hub</Link><Link to="/talent"  className="" >iCost Talent Connect</Link></div>
<div className="footer-group">
<h3>Member support</h3><Link to="/login"  className="" >Member Login</Link><Link to="/verify"  className="" >Certificate Verification</Link><Link to="/policies"  className="" >Policies</Link></div></div>
<div className="footer-bottom"><span>© 2026 iCost Academy. All rights reserved.</span></div></footer>)}
export function Page_home(){return (<main id="home" className="page home-page">
<section className="home-hero">
<div className="hero-text"><span className="eyebrow brand-kicker">School of Cost Engineering</span>
<h1>Build expertise.<br /><span>Engineer better costs.</span></h1>
<p className="hero-lead">Practical education, professional certifications and industry-focused cost engineering solutions.</p>
<p>iCost Academy helps engineers, sourcing professionals and organizations develop the capabilities to understand product cost, improve value and make better business decisions.</p>
<div className="actions"><Link to="/programs" className="primary"  >Explore learning programs <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/corporate" className="secondary"  >Solutions for organizations <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div>
<div className="hero-note">Empowering Cost Engineers</div></div>
<div className="photograph hero-photo"><img src="/v72/hero.png" alt="Illustrative industrial cost engineering workstation with a CAD model and manufactured components" width="1536" height="1024" /></div></section>
<section className="audience-section">
<div className="audience-card">
<div className="audience-title">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6l9-4 9 4-9 4-9-4z M6 8v7c4 3 8 3 12 0V8 M21 7v8"/></svg></div>
<div>
<h2>For individuals</h2>
<p>Engineers, students and industry professionals</p></div></div>
<div className="audience-links"><Link to="/programs"  >
<div><strong>Programs</strong><span>Build practical technical and professional skills.</span></div><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/certifications"  >
<div><strong>Certifications</strong><span>Choose the qualification that matches your experience.</span></div><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div>
<div className="audience-card">
<div className="audience-title">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 21V3h16v18 M2 21h20 M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-6h4v6"/></svg></div>
<div>
<h2>For organizations</h2>
<p>Engineering leaders, HR and business teams</p></div></div>
<div className="audience-links"><Link to="/corporate"  >
<div><strong>Corporate Solutions</strong><span>Develop teams, strengthen capability and evaluate talent.</span></div><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/costdex"  >
<div><strong>CostDEX</strong><span>Professional should-costing and cost analysis services.</span></div><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section intro-section">
<div><span className="eyebrow">About iCost Academy</span>
<h2>Bridging engineering education and industrial expectations.</h2>
<p>Cost engineering requires more than knowing a price. It requires an understanding of manufacturing, materials, technology, design decisions and business context. Our learning approach combines technical knowledge, applied mentorship and professional competency development.</p><Link to="/about" className="link"  >Get to know iCost Academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div>
<div className="founder-fact"><span>Industry-led expertise</span><strong>20+</strong>
<p>Years of the founder's industry experience in cost engineering, should-costing and value engineering.</p></div></section>
<section className="section program-overview">
<div className="section-head">
<h2>Find the right learning pathway</h2>
<p>Choose a specialization aligned with your products, manufacturing processes and career goals.</p></div>
<div className="specialization-list"><Link to="/mechanical"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<div>
<h3>Mechanical Cost Engineering</h3>
<p>Should-costing across six manufacturing commodity groups.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/electronics"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 4h16v16H4z M8 8h8v8H8z M2 8h2m-2 8h2m16-8h2m-2 8h2M8 2v2m8-2v2M8 20v2m8-2v2"/></svg></div>
<div>
<h3>Electronics Cost Engineering</h3>
<p>PCB fabrication, electronic components and assembly costing.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/electromechanical"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6h4v4H3z M7 8h5a4 4 0 0 1 4 4v2m0 0v4m0-4h5v5h-5v-5 M7 8v9h4m-8-2h4v4H3z"/></svg></div>
<div>
<h3>Electromechanical Cost Engineering</h3>
<p>Low- and high-voltage wiring harness cost engineering.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/beyond"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M8 21v-4h8v4 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M3 6h2m14 0h2"/></svg></div>
<div>
<h3>Beyond Technical</h3>
<p>Strategic cost management, negotiation and professional effectiveness.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/aice"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 4v16 M12 5C5 0 2 8 5 11c-4 5 1 11 7 8 6 3 11-3 7-8 3-3 0-11-7-6 M5 11h4m6 0h4"/></svg></div>
<div>
<h3>AICE™</h3>
<p>AI-Enabled Cost Engineering · 12-month mentorship.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="section ">
<div className="section-head">
<h2>Professional certification pathways</h2>
<p>Three levels of competency development, from Associate to Practitioner to Expert.</p></div>
<div className="level-grid"><Link to="/cea"  className="level-card" >
<div className="level-label"><span>Level 1</span><span>30–45 days</span></div><strong>CEA™</strong>
<h3>Cost Engineering Associate</h3>
<p>Build a common foundation in practical cost engineering.</p><span className="link">Qualification details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/cep"  className="level-card" >
<div className="level-label"><span>Level 2</span><span>90 days</span></div><strong>CEP™</strong>
<h3>Cost Engineering Practitioner</h3>
<p>Develop technology-specific costing skills and practical models.</p><span className="link">Qualification details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/cee"  className="level-card" >
<div className="level-label"><span>Level 3</span><span>6 months</span></div><strong>CEE™</strong>
<h3>Cost Engineering Expert</h3>
<p>Advance into technical expertise and strategic application.</p><span className="link">Qualification details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div>
<div className="section-end"><Link to="/certifications" className="link"  >View the certification framework <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="aice-feature">
<div className="aice-copy"><span className="eyebrow">Special mentorship program</span>
<h2>AICE™<br /><span>AI-Enabled Cost Engineering</span></h2>
<p>A 12-month program for professionals ready to integrate AI into their cost engineering work.</p>
<div className="actions"><Link to="/aice" className="light"  >Explore AICE™ <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div>
<div className="aice-facts">
<div className="aice-metrics">
<div><strong>12</strong><span>Months</span></div>
<div><strong>20</strong><span>Planned modules</span></div></div>
<div className="phase"><span>Phase 1 · 6 months</span>
<h3>Mentorship</h3>
<p>Structured learning, workflows, assignments and practical guidance.</p></div>
<div className="phase"><span>Phase 2 · 6 months</span>
<h3>Execution</h3>
<p>Applied projects, mentor reviews and final assessment.</p></div></div></section>
<section className="section enterprise-section">
<div className="photograph "><img src="/v72/corporate.png" alt="Illustrative engineering team reviewing manufacturing and cost information" width="1536" height="1024" /></div>
<div>
<div className="section-head"><span className="eyebrow">Corporate Solutions</span>
<h2>Develop the capability of your organization.</h2>
<p>Build the right technical skills, consistent methodologies and specialist talent.</p></div>
<div className="line-list">
<article>
<h3>Corporate Training</h3>
<p>Customized technical training aligned with your products and team requirements.</p></article>
<article>
<h3>Capability Development</h3>
<p>A structured approach to developing internal cost engineering capability.</p></article>
<article>
<h3>Technical Hiring Support</h3>
<p>Specialist assessment and interview support for technical positions.</p></article></div>
<div className="actions"><Link to="/corporate" className="primary"  >Explore Corporate Solutions <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/costdex" className="link"  >Need a should-costing service? <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section soft-section">
<div className="section-head">
<h2>iCost Ecosystem</h2>
<p>Extend your learning, engineering productivity and career development through four complementary initiatives.</p></div>
<div className="grid grid-4"><Link to="/icostai" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 4v16 M12 5C5 0 2 8 5 11c-4 5 1 11 7 8 6 3 11-3 7-8 3-3 0-11-7-6 M5 11h4m6 0h4"/></svg></div>
<h3>iCost AI</h3>
<p>Interactive product should-cost estimation tool and CAD-enabled sheet metal workbench.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/gpt" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 4h18v13H9l-6 4z M7 9h10m-10 4h6"/></svg></div>
<h3>iCostGPT</h3>
<p>Specialized conversational assistance for cost engineering.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/knowledge-hub" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 4h4v16H3z M9 4h4v16H9z M15 5l4-1 4 15-4 1z"/></svg></div>
<h3>iCost Knowledge Hub</h3>
<p>Technical articles, references and engineering resources.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/talent" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M2 12a3 3 0 0 0 0-6m20 6a3 3 0 0 0 0-6"/></svg></div>
<h3>iCost Talent Connect</h3>
<p>Professional career and employer connections.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div></section>
<section className="section ">
<div className="section-head">
<h2>Learn from the professional community</h2></div>
<div className="community-row">
<div>
<h3>Our learners and their professional journeys</h3>
<p>iCost Academy brings together professionals interested in cost engineering, manufacturing, sourcing and value improvement.</p><Link to="/success" className="link"  >Student Success Stories <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div>
<div>
<h3>Industries we address</h3>
<p>Automotive, industrial manufacturing, electronics, aerospace, energy and engineering services.</p><Link to="/about" className="link"  >Our community and approach <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Latest insights</h2>
<p>Perspectives on the work of cost engineers and the skills shaping the profession.</p></div>
<div className="article-list"><Link to="/article-estimator"  className="article-tile" ><span className="meta">Cost engineering</span>
<h3>Cost Engineer vs. Cost Estimator</h3>
<p>What distinguishes estimation from cost engineering in industrial practice?</p><span className="link">Read article <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/article-negotiation"  className="article-tile" ><span className="meta">Negotiation</span>
<h3>Moving Beyond Supplier Price</h3>
<p>Prepare more productive supplier discussions using technical evidence.</p><span className="link">Read article <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/article-ai"  className="article-tile" ><span className="meta">AI-enabled engineering</span>
<h3>How AI Is Changing Cost Engineering</h3>
<p>A practical look at responsible AI adoption in engineering work.</p><span className="link">Read article <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div>
<div className="section-end"><Link to="/knowledge-hub" className="link"  >Explore Knowledge Hub <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="section event-strip">
<div className="event-date"><strong>10</strong><span>JAN 2027</span></div>
<div><span className="eyebrow">Upcoming workshop</span>
<h2>Should-Costing 101</h2>
<p>Sunday, 9:00 AM–12:00 PM IST · Online via Zoom</p></div><Link to="/contact" className="secondary"  state={{category:"Workshop Enquiry"}} >Workshop enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></section>
<section className="action-band">
<div>
<h2>Take the next step with iCost Academy.</h2>
<p>Discuss your learning objectives or organizational requirements with the academy.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"General Enquiry"}} >Contact us <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_about(){return (<main id="about" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><span>About</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>A school built around real engineering practice.</h1>
<p>Our purpose is to develop professional cost engineering capabilities and connect them with industrial needs.</p>
<div className="actions"><Link to="/programs" className="primary"  >Explore programs <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Our purpose</h2></div>
<div className="text-split">
<div>
<p>iCost Academy is a specialized School of Cost Engineering, established to develop industry-relevant competencies in should-costing, manufacturing process economics, value engineering and strategic cost management.</p>
<p>Our focus is the practical application of engineering knowledge. We help people develop the technical confidence to analyze costs, communicate their findings and contribute to business decisions.</p></div><aside className="quote-panel">
<h3>Empowering Cost Engineers</h3>
<p>We connect manufacturing knowledge, practical learning and professional development.</p></aside></div></section>
<section className="section ">
<div className="section-head">
<h2>Vision, mission and core values</h2></div>
<div className="grid grid-3">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M3 12h18 M12 3c-5 6-5 12 0 18 5-6 5-12 0-18"/></svg></div>
<h3>Vision</h3>
<p>Build a professional learning ecosystem for the next generation of cost engineers.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<h3>Mission</h3>
<p>Bridge education and industry through applied engineering knowledge and mentorship.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg></div>
<h3>Core values</h3>
<p>Technical integrity, transparency, professional responsibility and continuous learning.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Founder &amp; leadership</h2></div>
<div className="founder-profile">
<div className="founder-initials">MMK</div>
<div>
<h3>MM Kuppusamy</h3><span className="meta">Program Director | iCost Academy</span>
<p>Over 20 years of industry experience in cost engineering, should-costing, value engineering and strategic sourcing support. His experience spans major manufacturing commodities, cost modeling methodologies and industrial costing tools.</p>
<p>His approach emphasizes manufacturing knowledge, practical application and the ability to explain technical decisions in a business context.</p></div></div></section>
<section className="section ">
<div className="section-head">
<h2>How we teach</h2></div>
<div className="process">
<article><span>01</span>
<h3>Understand</h3>
<p>Study the product, processes and manufacturing requirements.</p></article>
<article><span>02</span>
<h3>Apply</h3>
<p>Develop practical models and assignments using engineering principles.</p></article>
<article><span>03</span>
<h3>Validate</h3>
<p>Review assumptions, build confidence and demonstrate competency.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Our community</h2></div>
<div className="text-split">
<div>
<p>We welcome students and professionals across engineering, sourcing, procurement, supply chain and manufacturing functions.</p><Link to="/success" className="link"  >Student Success Stories <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div>
<div className="industry-list">
<h3>Relevant industries</h3>
<p>Automotive · Electronics · Industrial Manufacturing · Energy · Aerospace · Engineering Services</p></div></div></section>
<section className="action-band">
<div>
<h2>Find a pathway that fits your goals.</h2>
<p>Explore individual mentorship programs, certifications and corporate solutions.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"General Enquiry"}} >Contact us <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_success(){return (<main id="success" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/about"  >About</Link><span> / </span><span>Student Success Stories</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Our learners. Their professional journeys.</h1>
<p>Learner experiences, career milestones and professional development.</p></div></section>
<section className="section ">
<div className="section-head">
<h2>Student stories</h2></div>
<div className="quiet-empty">
<h3>Share your learning journey</h3>
<p>Verified student stories and approved photographs will be published with the learners’ consent. If you have completed a program, we welcome your story.</p><Link to="/contact" className="primary"  state={{category:"Student Success Story"}} >Submit a success story <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="section ">
<div className="section-head">
<h2>Learner community</h2></div>
<p>Our community connects professionals across engineering, manufacturing, sourcing and commercial functions.</p><Link to="/about" className="link"  >About our community <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></section></main>)}
export function Page_services(){return (<main id="services" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><span>Services</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Services for professionals and organizations.</h1>
<p>Choose learning and certification for individual development, or specialist services for your organization.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"General Enquiry"}} >Speak to the academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>For individuals</h2></div>
<div className="grid grid-2"><Link to="/programs" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6l9-4 9 4-9 4-9-4z M6 8v7c4 3 8 3 12 0V8 M21 7v8"/></svg></div>
<h3>Programs</h3>
<p>Develop technical and professional competencies through structured learning.</p><span className="link">Explore programs <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/certifications" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M8 14l-2 7 6-3 6 3-2-7 M10 9l1.5 1.5L15 7"/></svg></div>
<h3>Certifications</h3>
<p>Understand the competency levels and qualification pathways.</p><span className="link">View certifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div></section>
<section className="section ">
<div className="section-head">
<h2>For organizations</h2></div>
<div className="grid grid-2"><Link to="/corporate" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 21V3h16v18 M2 21h20 M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-6h4v6"/></svg></div>
<h3>Corporate Solutions</h3>
<p>Customized training, capability development and technical hiring support.</p><span className="link">Explore solutions <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/costdex" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M5 3h14v18H5z M8 7h8 M8 12h2m4 0h2m-8 4h2m4 0h2"/></svg></div>
<h3>CostDEX</h3>
<p>Professional should-costing, cost breakdown and supplier quotation analysis.</p><span className="link">Explore services <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div></section>
<section className="action-band">
<div>
<h2>Discuss your requirements.</h2>
<p>We can help you identify an appropriate service or learning pathway.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"General Enquiry"}} >Contact the academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_programs(){return (<main id="programs" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/services"  >Services</Link><span> / </span><span>Programs</span></div>
<section className="page-hero with-image">
<div className="page-intro">
<h1>Industry-focused learning programs.</h1>
<p>Technical, strategic and AI-enabled learning for aspiring and experienced cost engineering professionals.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Program & Admission Enquiry"}} >Find the right program <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div>
<div className="photograph "><img src="/v72/products.png" alt="Industry-focused learning programs. — illustrative industrial photography" width="1536" height="1024" /></div></section>
<section className="section ">
<div className="section-head">
<h2>Learning pathways</h2>
<p>Choose a technical specialization or develop broader professional and AI-enabled capabilities.</p></div>
<div className="specialization-list"><Link to="/mechanical"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<div>
<h3>Mechanical Cost Engineering</h3>
<p>Should-costing across six manufacturing commodity groups.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/electronics"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 4h16v16H4z M8 8h8v8H8z M2 8h2m-2 8h2m16-8h2m-2 8h2M8 2v2m8-2v2M8 20v2m8-2v2"/></svg></div>
<div>
<h3>Electronics Cost Engineering</h3>
<p>PCB fabrication, electronic components and assembly costing.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/electromechanical"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6h4v4H3z M7 8h5a4 4 0 0 1 4 4v2m0 0v4m0-4h5v5h-5v-5 M7 8v9h4m-8-2h4v4H3z"/></svg></div>
<div>
<h3>Electromechanical Cost Engineering</h3>
<p>Low- and high-voltage wiring harness cost engineering.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/beyond"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M8 21v-4h8v4 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M3 6h2m14 0h2"/></svg></div>
<div>
<h3>Beyond Technical</h3>
<p>Strategic cost management, negotiation and professional effectiveness.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/aice"  className="specialization" >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 4v16 M12 5C5 0 2 8 5 11c-4 5 1 11 7 8 6 3 11-3 7-8 3-3 0-11-7-6 M5 11h4m6 0h4"/></svg></div>
<div>
<h3>AICE™</h3>
<p>AI-Enabled Cost Engineering · 12-month mentorship.</p></div><svg className="special-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="section ">
<div className="section-head">
<h2>Who should join?</h2></div>
<div className="grid grid-3">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6l9-4 9 4-9 4-9-4z M6 8v7c4 3 8 3 12 0V8 M21 7v8"/></svg></div>
<h3>Aspiring cost engineers</h3>
<p>Build the technical foundation required to understand manufacturing and product cost.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<h3>Practicing professionals</h3>
<p>Strengthen commodity expertise and apply structured cost engineering methods.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 7l4-3 5 3 5-3 4 3v8l-6 5-3-2-3 2-6-5z M7 10l5 5 5-5"/></svg></div>
<h3>Sourcing &amp; engineering teams</h3>
<p>Develop technical insight for sourcing, value engineering and commercial reviews.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Learning and qualification</h2></div>
<div className="text-split">
<div>
<p>Programs focus on what you learn. Certifications define the competency level you can demonstrate. Your learning pathway and applicable qualification depend on your experience and chosen specialization.</p><Link to="/certifications" className="link"  >See the qualification pathway <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div>
<div className="mini-panel"><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Structured technical learning</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Guided practical assignments</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Mentorship and competency assessments</span></li></ul></div></div></section>
<section className="action-band">
<div>
<h2>Choose your next learning pathway.</h2>
<p>Contact us to confirm eligibility, curriculum, upcoming batches and fees.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Program & Admission Enquiry"}} >Program enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_mechanical(){return (<main id="mechanical" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/programs"  >Programs</Link><span> / </span><span>Mechanical Cost Engineering</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Mechanical Cost Engineering</h1>
<p>Develop commodity-specific manufacturing and should-costing expertise.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Program & Admission Enquiry"}} >Request program details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Program coverage</h2>
<p>Six core manufacturing commodities.</p></div>
<div className="line-list">
<article>
<h3>Sheet Metal &amp; Stamping</h3>
<p>Blank development, cutting, bending, stamping and material utilization.</p></article>
<article>
<h3>Machining</h3>
<p>Turning, milling, tooling, process routing and machine selection.</p></article>
<article>
<h3>Casting</h3>
<p>Sand casting and high-pressure die casting manufacturing routes.</p></article>
<article>
<h3>Forging</h3>
<p>Hot and cold forging, stock preparation, press selection and finishing.</p></article>
<article>
<h3>Plastics</h3>
<p>Injection and compression molding, materials and tooling.</p></article>
<article>
<h3>Welding &amp; Fabrication</h3>
<p>Welding processes, assemblies, routing and fabrication.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Who should join?</h2></div>
<p>Mechanical, design, manufacturing, sourcing and cost engineering professionals.</p></section>
<section className="section ">
<div className="section-head">
<h2>What you will develop</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Interpret technical drawings and manufacturing requirements.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Understand process routes, equipment selection and cost drivers.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Develop and validate bottom-up cost models.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Qualification pathway</h2></div>
<div className="inline-panel"><strong>CEA™ · CEP-ME™ · CEE™ (where applicable)</strong><Link to="/certifications" className="link"  >View qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="action-band">
<div>
<h2>Discuss your learning objectives.</h2>
<p>Request the curriculum, eligibility criteria, duration and enrollment details.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Program & Admission Enquiry"}} >Program enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_electronics(){return (<main id="electronics" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/programs"  >Programs</Link><span> / </span><span>Electronics Cost Engineering</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Electronics Cost Engineering</h1>
<p>Develop practical expertise in PCB and PCBA costing.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Program & Admission Enquiry"}} >Request program details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Program coverage</h2>
<p>PCB fabrication and electronic assembly.</p></div>
<div className="line-list">
<article>
<h3>PCB Cost Engineering</h3>
<p>Board construction, fabrication processes, panel utilization and technical cost drivers.</p></article>
<article>
<h3>PCBA Cost Engineering</h3>
<p>Electronic BOM, surface-mount and through-hole assembly, inspection and testing.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Who should join?</h2></div>
<p>Electronics, sourcing, manufacturing and cost engineering professionals.</p></section>
<section className="section ">
<div className="section-head">
<h2>What you will develop</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Interpret electronic BOM and board specifications.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Understand fabrication and assembly process requirements.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Develop structured cost models for electronics.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Qualification pathway</h2></div>
<div className="inline-panel"><strong>CEA™ · CEP-EL™</strong><Link to="/certifications" className="link"  >View qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="action-band">
<div>
<h2>Discuss your learning objectives.</h2>
<p>Request the curriculum, eligibility criteria, duration and enrollment details.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Program & Admission Enquiry"}} >Program enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_electromechanical(){return (<main id="electromechanical" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/programs"  >Programs</Link><span> / </span><span>Electromechanical Cost Engineering</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Electromechanical Cost Engineering</h1>
<p>Understand and model the cost of electrical harnesses.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Program & Admission Enquiry"}} >Request program details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Program coverage</h2>
<p>Low- and high-voltage wiring harnesses.</p></div>
<div className="line-list">
<article>
<h3>LV Wiring Harness</h3>
<p>Wire, terminals, connectors, crimping, assembly and continuity testing.</p></article>
<article>
<h3>HV Wiring Harness</h3>
<p>High-voltage cable, shielding, connectors, insulation, termination and testing.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Who should join?</h2></div>
<p>Electrical, automotive, electromechanical, sourcing and cost engineering professionals.</p></section>
<section className="section ">
<div className="section-head">
<h2>What you will develop</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Interpret wire lists, connectors and manufacturing requirements.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Understand harness assembly routing and material requirements.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Develop practical harness cost models.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Qualification pathway</h2></div>
<div className="inline-panel"><strong>CEA™ · CEP-EM™</strong><Link to="/certifications" className="link"  >View qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="action-band">
<div>
<h2>Discuss your learning objectives.</h2>
<p>Request the curriculum, eligibility criteria, duration and enrollment details.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Program & Admission Enquiry"}} >Program enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_beyond(){return (<main id="beyond" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/programs"  >Programs</Link><span> / </span><span>Beyond Technical</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Beyond Technical</h1>
<p>Strengthen the professional skills that extend engineering impact.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Program & Admission Enquiry"}} >Request program details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Program coverage</h2>
<p>Strategic, managerial and commercial competencies.</p></div>
<div className="line-list">
<article>
<h3>Strategic Cost Management</h3>
<p>Cost reduction strategy, target cost and opportunity development.</p></article>
<article>
<h3>Fact-Based Negotiation</h3>
<p>Preparation, technical evidence, alternatives and stakeholder alignment.</p></article>
<article>
<h3>Strategic Sourcing</h3>
<p>Supplier evaluation and business decision-making.</p></article>
<article>
<h3>Leadership &amp; Communication</h3>
<p>Business acumen, stakeholder management and executive communication.</p></article>
<article>
<h3>Career &amp; Interview Mastery</h3>
<p>Technical interview preparation, role transitions and professional development.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Who should join?</h2></div>
<p>Experienced engineers, sourcing professionals and aspiring technical leaders.</p></section>
<section className="section ">
<div className="section-head">
<h2>What you will develop</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Communicate technical findings with clarity.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Prepare evidence-led negotiations and cost improvement recommendations.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Develop strategic judgment and professional confidence.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Qualification pathway</h2></div>
<div className="inline-panel"><strong>Beyond Technical mentorship · CEE™ as applicable</strong><Link to="/certifications" className="link"  >View qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="action-band">
<div>
<h2>Discuss your learning objectives.</h2>
<p>Request the curriculum, eligibility criteria, duration and enrollment details.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Program & Admission Enquiry"}} >Program enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_aice(){return (<main id="aice" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/programs"  >Programs</Link><span> / </span><span>AICE™ — AI-Enabled Cost Engineering</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">AICE™ · Special professional mentorship</span>
<h1>AI-Enabled Cost Engineering</h1>
<p>A 12-month professional mentorship program for applying artificial intelligence to cost engineering workflows, combining 20 planned modules with guided implementation projects.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"AICE™ Programme Enquiry"}} >Request AICE™ details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="aice-feature">
<div className="aice-copy"><span className="eyebrow">Special mentorship program</span>
<h2>AICE™<br /><span>AI-Enabled Cost Engineering</span></h2>
<p>A 12-month program for professionals ready to integrate AI into their cost engineering work.</p>
<div className="actions"><Link to="/contact" className="light"  state={{category:"AICE™ Programme Enquiry"}} >Request AICE™ details <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div>
<div className="aice-facts">
<div className="aice-metrics">
<div><strong>12</strong><span>Months</span></div>
<div><strong>20</strong><span>Planned modules</span></div></div>
<div className="phase"><span>Phase 1 · 6 months</span>
<h3>Mentorship</h3>
<p>Structured learning, workflows, assignments and practical guidance.</p></div>
<div className="phase"><span>Phase 2 · 6 months</span>
<h3>Execution</h3>
<p>Applied projects, mentor reviews and final assessment.</p></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Who is AICE™ for?</h2></div>
<div className="text-split">
<p>Cost engineers and experienced engineering or sourcing professionals who want to apply artificial intelligence to practical cost engineering work.</p>
<div className="mini-panel"><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>AI-enabled engineering workflows</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Applied projects and mentor guidance</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Competency development and assessment</span></li></ul></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Focus areas</h2></div>
<div className="grid grid-3">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 4v16 M12 5C5 0 2 8 5 11c-4 5 1 11 7 8 6 3 11-3 7-8 3-3 0-11-7-6 M5 11h4m6 0h4"/></svg></div>
<h3>AI-enabled engineering</h3>
<p>Understand responsible AI use and design practical workflows.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 3h18v18H3z M3 9h18 M9 9v12 M15 9v12 M3 15h18"/></svg></div>
<h3>Cost engineering applications</h3>
<p>Apply AI to information processing, engineering documentation and modeling support.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<h3>Implementation projects</h3>
<p>Build and validate workflows in guided real-world applications.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Apply your learning with digital engineering tools</h2></div>
<p>AICE™ is the structured 12-month mentorship program. iCost AI is a separate product should-cost estimation tool within the iCost Ecosystem.</p><Link to="/icostai" className="link"  >Explore the iCost AI tool <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></section>
<section className="action-band">
<div>
<h2>Develop AI-enabled cost engineering capabilities.</h2>
<p>Ask about the 20-module curriculum, eligibility and mentorship availability.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"AICE™ Programme Enquiry"}} >Register interest in AICE™ <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_certifications(){return (<main id="certifications" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/services"  >Services</Link><span> / </span><span>Certifications</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Professional certification pathways.</h1>
<p>Progress through CEA™, CEP™ and CEE™ according to your professional competency and experience.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Certification Enquiry"}} >Discuss your qualification <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Certification pyramid</h2>
<p>The three levels reflect increasing technical and professional competency.</p></div>
<div className="pyramid-layout">
<div className="pyramid"><svg viewBox="0 0 440 290" role="img" aria-label="Certification progression, CEA Associate at the base, CEP Practitioner in the middle, CEE Expert at the top"><path d="M220 7L286 103H154Z" fill="#dceaf4" stroke="#91b4cf"/><text x="220" y="55" fontSize="11" textAnchor="middle" fill="#163c63">LEVEL 3</text><text x="220" y="76" textAnchor="middle" fontSize="24" fontWeight="650" fill="#163c63">CEE™</text><text x="220" y="92" textAnchor="middle" fontSize="12" fill="#163c63">Expert</text><path d="M148 112H292L350 194H90Z" fill="#8eb8dc"/><text x="220" y="137" textAnchor="middle" fontSize="12" fill="#142d4c">LEVEL 2</text><text x="220" y="164" textAnchor="middle" fontSize="28" fontWeight="650" fill="#142d4c">CEP™</text><text x="220" y="182" textAnchor="middle" fontSize="13" fill="#142d4c">Practitioner</text><path d="M84 203H356L422 284H18Z" fill="#153b62"/><text x="220" y="226" textAnchor="middle" fontSize="12" fill="#fff">LEVEL 1</text><text x="220" y="253" textAnchor="middle" fontSize="30" fontWeight="650" fill="#fff">CEA™</text><text x="220" y="272" textAnchor="middle" fontSize="14" fill="#fff">Associate</text></svg></div>
<div className="pyramid-desc"><Link to="/cee"  ><span className="meta">Level 3 · 6 months</span>
<h3>CEE™ — Cost Engineering Expert</h3>
<p>Advance into technical expertise and strategic application.</p><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/cep"  ><span className="meta">Level 2 · 90 days</span>
<h3>CEP™ — Cost Engineering Practitioner</h3>
<p>Develop technology-specific costing skills and practical models.</p><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link><Link to="/cea"  ><span className="meta">Level 1 · 30–45 days</span>
<h3>CEA™ — Cost Engineering Associate</h3>
<p>Build a common foundation in practical cost engineering.</p><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Compare the qualifications</h2></div>
<div className="table-wrap"><table><thead><tr><th scope="col">Level</th><th scope="col">Qualification</th><th scope="col">Duration</th><th scope="col">Focus</th></tr></thead><tbody><tr><td>Level 1</td><td>CEA™ — Cost Engineering Associate</td><td>30–45 days</td><td>Build a common foundation in practical cost engineering.</td></tr><tr><td>Level 2</td><td>CEP™ — Cost Engineering Practitioner</td><td>90 days</td><td>Develop technology-specific costing skills and practical models.</td></tr><tr><td>Level 3</td><td>CEE™ — Cost Engineering Expert</td><td>6 months</td><td>Advance into technical expertise and strategic application.</td></tr></tbody></table></div></section>
<section className="section ">
<div className="section-head">
<h2>Level 2 specializations</h2></div>
<div className="grid grid-3"><Link to="/mechanical" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<h3>CEP-ME™</h3>
<p>Mechanical Cost Engineering</p><span className="link">View program <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/electronics" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 4h16v16H4z M8 8h8v8H8z M2 8h2m-2 8h2m16-8h2m-2 8h2M8 2v2m8-2v2M8 20v2m8-2v2"/></svg></div>
<h3>CEP-EL™</h3>
<p>Electronics Cost Engineering</p><span className="link">View program <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/electromechanical" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6h4v4H3z M7 8h5a4 4 0 0 1 4 4v2m0 0v4m0-4h5v5h-5v-5 M7 8v9h4m-8-2h4v4H3z"/></svg></div>
<h3>CEP-EM™</h3>
<p>Electromechanical Cost Engineering</p><span className="link">View program <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div></section>
<section className="aice-feature">
<div className="aice-copy"><span className="eyebrow">Special mentorship program</span>
<h2>AICE™<br /><span>AI-Enabled Cost Engineering</span></h2>
<p>A 12-month program for professionals ready to integrate AI into their cost engineering work.</p>
<div className="actions"><Link to="/aice" className="light"  >Explore AICE™ <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div>
<div className="aice-facts">
<div className="aice-metrics">
<div><strong>12</strong><span>Months</span></div>
<div><strong>20</strong><span>Planned modules</span></div></div>
<div className="phase"><span>Phase 1 · 6 months</span>
<h3>Mentorship</h3>
<p>Structured learning, workflows, assignments and practical guidance.</p></div>
<div className="phase"><span>Phase 2 · 6 months</span>
<h3>Execution</h3>
<p>Applied projects, mentor reviews and final assessment.</p></div></div></section><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>Professional Diploma in Cost Engineering</h3>
<p>Upcoming program. Curriculum and admission information will be announced.</p></div><Link to="/diploma" className="link"  >Program information <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></aside>
<section className="section ">
<div className="section-head">
<h2>Assessment and qualification</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Qualification eligibility is reviewed against the relevant learning pathway.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Assessment includes applicable learning, practical work and competency evaluation.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Certification is issued by iCost Academy; final eligibility and assessment requirements apply.</span></li></ul>
<div className="section-end"><Link to="/verify" className="link"  >Certificate verification <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section>
<section className="action-band">
<div>
<h2>Plan your certification journey.</h2>
<p>Confirm the appropriate qualification, prerequisites and upcoming batch.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Certification Enquiry"}} >Certification enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_cea(){return (<main id="cea" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/certifications"  >Certifications</Link><span> / </span><span>CEA™ — Cost Engineering Associate</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">Level 1 · CEA™</span>
<h1>Cost Engineering Associate</h1>
<p>Build a common foundation in practical cost engineering.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Certification Enquiry"}} >Enquire about CEA™ <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<div className="fact-strip">
<div><span>Certification</span><strong>CEA™</strong></div>
<div><span>Duration</span><strong>30–45 days</strong></div>
<div><span>Competency</span><strong>Foundation &amp; fundamentals</strong></div></div>
<section className="section ">
<div className="section-head">
<h2>Who should apply?</h2></div>
<p>Aspiring cost engineers and professionals seeking a common foundation across all specializations.</p></section>
<section className="section ">
<div className="section-head">
<h2>Competency coverage</h2></div>
<div className="line-list">
<article>
<h3>Cost engineering foundations</h3>
<p>Cost elements, bottom-up estimation and cost breakdown principles.</p></article>
<article>
<h3>Manufacturing fundamentals</h3>
<p>Material usage, manufacturing routes and process economics.</p></article>
<article>
<h3>Practical modeling</h3>
<p>Core calculation methods and technical assumptions.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Expected outcomes</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Understand the fundamental principles of cost engineering.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Develop basic manufacturing cost models.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Explain assumptions and major cost drivers.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Assessment</h2></div>
<p>Applicable learning, assignments, practical models and assessments must be completed according to the academy’s qualification requirements. Confirm prerequisites and enrollment eligibility before joining.</p><Link to="/certifications" className="link"  >Compare all qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></section>
<section className="action-band">
<div>
<h2>Request qualification details.</h2>
<p>Discuss eligibility, curriculum, assessment and enrollment.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Certification Enquiry"}} >Certification enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_cep(){return (<main id="cep" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/certifications"  >Certifications</Link><span> / </span><span>CEP™ — Cost Engineering Practitioner</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">Level 2 · CEP™</span>
<h1>Cost Engineering Practitioner</h1>
<p>Develop technology-specific costing skills and practical models.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Certification Enquiry"}} >Enquire about CEP™ <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<div className="fact-strip">
<div><span>Certification</span><strong>CEP™</strong></div>
<div><span>Duration</span><strong>90 days</strong></div>
<div><span>Competency</span><strong>Specialization &amp; practical application</strong></div></div>
<section className="section ">
<div className="section-head">
<h2>Who should apply?</h2></div>
<p>Practicing engineers looking to develop deeper competency in a selected technology.</p></section>
<section className="section ">
<div className="section-head">
<h2>Competency coverage</h2></div>
<div className="line-list">
<article>
<h3>Specialization</h3>
<p>Mechanical, Electronics or Electromechanical technology pathways.</p></article>
<article>
<h3>Practical models</h3>
<p>Commodity-specific cost models and process economics.</p></article>
<article>
<h3>Technical review</h3>
<p>Model validation, cost drivers and improvement opportunities.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Expected outcomes</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Build process-specific should-cost models.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Review engineering inputs and validate assumptions.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Present cost drivers confidently.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Assessment</h2></div>
<p>Applicable learning, assignments, practical models and assessments must be completed according to the academy’s qualification requirements. Confirm prerequisites and enrollment eligibility before joining.</p><Link to="/certifications" className="link"  >Compare all qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></section>
<section className="action-band">
<div>
<h2>Request qualification details.</h2>
<p>Discuss eligibility, curriculum, assessment and enrollment.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Certification Enquiry"}} >Certification enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_cee(){return (<main id="cee" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/certifications"  >Certifications</Link><span> / </span><span>CEE™ — Cost Engineering Expert</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">Level 3 · CEE™</span>
<h1>Cost Engineering Expert</h1>
<p>Advance into technical expertise and strategic application.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Certification Enquiry"}} >Enquire about CEE™ <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<div className="fact-strip">
<div><span>Certification</span><strong>CEE™</strong></div>
<div><span>Duration</span><strong>6 months</strong></div>
<div><span>Competency</span><strong>Expertise &amp; strategic application</strong></div></div>
<section className="section ">
<div className="section-head">
<h2>Who should apply?</h2></div>
<p>Experienced professionals ready for advanced technical and strategic work. Currently defined for the Mechanical pathway.</p></section>
<section className="section ">
<div className="section-head">
<h2>Competency coverage</h2></div>
<div className="line-list">
<article>
<h3>Advanced technical capability</h3>
<p>Complex cost models, manufacturing routing and validation.</p></article>
<article>
<h3>Value engineering</h3>
<p>DFMA, design-to-cost, design-to-value and value improvement.</p></article>
<article>
<h3>Beyond Technical</h3>
<p>Strategic cost management, communication and stakeholder leadership.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Expected outcomes</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Evaluate complex engineering and cost improvement opportunities.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Connect cost engineering outcomes to business objectives.</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Develop advanced technical and professional judgment.</span></li></ul></section>
<section className="section ">
<div className="section-head">
<h2>Assessment</h2></div>
<p>Applicable learning, assignments, practical models and assessments must be completed according to the academy’s qualification requirements. Confirm prerequisites and enrollment eligibility before joining.</p><Link to="/certifications" className="link"  >Compare all qualifications <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></section>
<section className="action-band">
<div>
<h2>Request qualification details.</h2>
<p>Discuss eligibility, curriculum, assessment and enrollment.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Certification Enquiry"}} >Certification enquiry <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_diploma(){return (<main id="diploma" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/certifications"  >Certifications</Link><span> / </span><span>Professional Diploma</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Professional Diploma in Cost Engineering</h1>
<p>Upcoming professional education pathway.</p></div></section>
<section className="section ">
<div className="section-head">
<h2>Program information</h2></div>
<p>The academy is developing this program. Curriculum, duration, eligibility and assessment details will be announced when finalized.</p></section>
<section className="action-band">
<div>
<h2>Register your interest.</h2>
<p>Ask about upcoming diploma announcements.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Certification Enquiry"}} >Contact the academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_corporate(){return (<main id="corporate" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/services"  >Services</Link><span> / </span><span>Corporate Solutions</span></div>
<section className="page-hero with-image">
<div className="page-intro">
<h1>Build stronger cost engineering teams.</h1>
<p>Specialist training, organizational capability development and technical hiring support tailored to industry requirements.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Corporate Solutions Enquiry"}} >Request a corporate proposal <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div>
<div className="photograph "><img src="/v72/corporate.png" alt="Build stronger cost engineering teams. — illustrative industrial photography" width="1536" height="1024" /></div></section>
<section className="section ">
<div className="section-head">
<h2>Three ways to support your organization</h2>
<p>Choose the service based on your business needs, team skills and workforce requirements.</p></div>
<div className="grid grid-3"><Link to="/corporate-training" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6l9-4 9 4-9 4-9-4z M6 8v7c4 3 8 3 12 0V8 M21 7v8"/></svg></div>
<h3>Corporate Training</h3>
<p>Build focused technical competency in teams.</p><span className="link">Explore solution <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/capability" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<h3>Capability Development</h3>
<p>Develop sustainable internal cost engineering methods and expertise.</p><span className="link">Explore solution <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/hiring" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M2 12a3 3 0 0 0 0-6m20 6a3 3 0 0 0 0-6"/></svg></div>
<h3>Technical Hiring Support</h3>
<p>Assess candidates against role-specific technical requirements.</p><span className="link">Explore solution <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div></section>
<section className="section ">
<div className="section-head">
<h2>Who we work with</h2></div>
<div className="grid grid-3">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<h3>Engineering leaders</h3>
<p>Cost engineering, design, manufacturing and value engineering functions.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 7l4-3 5 3 5-3 4 3v8l-6 5-3-2-3 2-6-5z M7 10l5 5 5-5"/></svg></div>
<h3>Commercial teams</h3>
<p>Strategic sourcing, procurement, purchasing and supplier development.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M2 12a3 3 0 0 0 0-6m20 6a3 3 0 0 0 0-6"/></svg></div>
<h3>HR &amp; talent leaders</h3>
<p>Team capability development and technical candidate evaluation.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>How an engagement works</h2></div>
<div className="process">
<article><span>01</span>
<h3>Understand</h3>
<p>Discuss business objectives, products, competencies and constraints.</p></article>
<article><span>02</span>
<h3>Define</h3>
<p>Agree the scope, timeline, deliverables and assessment approach.</p></article>
<article><span>03</span>
<h3>Deliver</h3>
<p>Execute the agreed training, capability development or hiring support.</p></article>
<article><span>04</span>
<h3>Review</h3>
<p>Review outcomes and determine next steps.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Looking for engineering cost analysis?</h2></div><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>CostDEX</h3>
<p>For organizations requiring professional should-cost modeling, cost breakdown analysis or supplier quotation reviews.</p></div><Link to="/costdex" className="link"  >Explore CostDEX <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></aside></section>
<section className="action-band">
<div>
<h2>Let us understand your organization’s needs.</h2>
<p>Request a customized proposal for Corporate Training, Capability Development or Technical Hiring Support.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Corporate Solutions Enquiry"}} >Request a corporate proposal <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_corporate_training(){return (<main id="corporate-training" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/corporate"  >Corporate Solutions</Link><span> / </span><span>Corporate Training</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Customized technical training</h1>
<p>Develop focused technical capability in your engineering and commercial teams.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Corporate Training Enquiry"}} >Request scope and pricing <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Solution coverage</h2></div>
<div className="line-list">
<article>
<h3>Should-Costing &amp; Manufacturing</h3>
<p>Technical costing methods and commodity-specific manufacturing knowledge.</p></article>
<article>
<h3>Value Engineering</h3>
<p>DFMA, design-to-cost, design-to-value and improvement methodologies.</p></article>
<article>
<h3>Commercial Excellence</h3>
<p>Fact-based negotiation and strategic cost management.</p></article>
<article>
<h3>AI-Enabled Cost Engineering</h3>
<p>Digital and AI-enabled capability development where appropriate.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Engagement deliverables</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Customized curriculum and learning objectives</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Practical exercises, workbooks and guided technical assignments</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Relevant learning assessments and feedback</span></li></ul></section><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>Flexible engagement</h3>
<p>Indicative duration: 1–5 days / customized. Scope, timeline and pricing are agreed with each organization.</p></div></aside>
<section className="action-band">
<div>
<h2>Request scope and pricing.</h2>
<p>Tell us your requirements, team context and desired outcomes.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Corporate Training Enquiry"}} >Request a proposal <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_capability(){return (<main id="capability" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/corporate"  >Corporate Solutions</Link><span> / </span><span>Capability Development</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Develop sustainable organizational capability</h1>
<p>A structured approach to strengthening your internal cost engineering function.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Capability Development Enquiry"}} >Request scope and pricing <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Solution coverage</h2></div>
<div className="line-list">
<article>
<h3>Competency assessment</h3>
<p>Identify skill gaps and organizational development priorities.</p></article>
<article>
<h3>Methodology standardization</h3>
<p>Develop consistent modeling practices, templates and review methods.</p></article>
<article>
<h3>Capability roadmap</h3>
<p>Define roles, competencies and staged development priorities.</p></article>
<article>
<h3>Implementation support</h3>
<p>Apply agreed methods to relevant products and engineering applications.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Engagement deliverables</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Competency baseline and development roadmap</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Agreed methodology and process standards</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Progress reviews and sustainability recommendations</span></li></ul></section><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>Flexible engagement</h3>
<p>Indicative duration: 3–6 months / customized. Scope, timeline and pricing are agreed with each organization.</p></div></aside>
<section className="action-band">
<div>
<h2>Request scope and pricing.</h2>
<p>Tell us your requirements, team context and desired outcomes.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Capability Development Enquiry"}} >Request a proposal <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_hiring(){return (<main id="hiring" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/corporate"  >Corporate Solutions</Link><span> / </span><span>Technical Hiring Support</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Evaluate technical candidates with confidence</h1>
<p>Specialist assessment support aligned with the competencies required for each role.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Technical Hiring Support Enquiry"}} >Request scope and pricing <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Solution coverage</h2></div>
<div className="line-list">
<article>
<h3>Role and competency mapping</h3>
<p>Define technical skills and responsibilities against the role requirements.</p></article>
<article>
<h3>Technical resume screening</h3>
<p>Review relevant candidate experience against agreed criteria.</p></article>
<article>
<h3>Technical assessment and interview</h3>
<p>Evaluate manufacturing knowledge, costing capability and problem-solving.</p></article>
<article>
<h3>Candidate evaluation</h3>
<p>Document role-relevant strengths, gaps and readiness.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Engagement deliverables</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Role-specific competency criteria</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Structured technical evaluation</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Candidate assessment reports and onboarding recommendations, where agreed</span></li></ul></section><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>Flexible engagement</h3>
<p>Indicative duration: 2–6 weeks / customized. Scope, timeline and pricing are agreed with each organization.</p></div></aside>
<section className="section ">
<div className="section-head">
<h2>Specialist assessment and talent discovery</h2></div>
<p>Employers can use <Link to="/talent" className="link"  >iCost Talent Connect <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link> to explore career and talent connections. Technical Hiring Support focuses on specialist candidate evaluation. Hiring decisions remain with the employer.</p></section>
<section className="action-band">
<div>
<h2>Request scope and pricing.</h2>
<p>Tell us your requirements, team context and desired outcomes.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Technical Hiring Support Enquiry"}} >Request a proposal <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_costdex(){return (<main id="costdex" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/services"  >Services</Link><span> / </span><span>CostDEX</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">CostDEX</span>
<h1>Professional should-costing services.</h1>
<p>Cost Digital Engineering Exchange — technical cost analysis supporting sourcing, engineering and commercial decisions.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"CostDEX Enquiry"}} >Request a quote <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>CostDEX services</h2></div>
<div className="grid grid-3">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M5 3h14v18H5z M8 7h8 M8 12h2m4 0h2m-8 4h2m4 0h2"/></svg></div>
<h3>Should-Cost Modeling</h3>
<p>Independent bottom-up cost models based on engineering and manufacturing inputs.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 3h18v18H3z M3 9h18 M9 9v12 M15 9v12 M3 15h18"/></svg></div>
<h3>Cost Breakdown Analysis</h3>
<p>Structured visibility into material, process and other agreed cost elements.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 3h12l4 4v14H4z M16 3v5h4 M8 11h8M8 15h5 M8 18h8"/></svg></div>
<h3>Supplier Quotation Analysis</h3>
<p>Review quoted costs against a technical baseline and agreed assumptions.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<h3>Cost Benchmarking</h3>
<p>Comparable manufacturing and cost-driver analysis for sourcing decisions.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<h3>Manufacturing Process Costing</h3>
<p>Analyze process routes, equipment and manufacturing requirements.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg></div>
<h3>Cost Model Validation</h3>
<p>Review assumptions, identify discrepancies and support cost-improvement decisions.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>How we engage</h2></div>
<div className="process">
<article><span>01</span>
<h3>Understand the requirement</h3>
<p>Clarify the commodity, business objective and required deliverables.</p></article>
<article><span>02</span>
<h3>Agree scope and confidentiality</h3>
<p>Confirm technical inputs, confidentiality arrangements and proposal.</p></article>
<article><span>03</span>
<h3>Develop and review</h3>
<p>Build the model or analysis, review assumptions and deliver the agreed output.</p></article></div></section>
<section className="section ">
<div className="section-head">
<h2>What customers receive</h2></div><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Structured cost model or analysis aligned with the agreed scope</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Transparent calculation backup, assumptions and cost drivers</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Cost breakdown and relevant benchmarking or quotation-review findings</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Management summary and recommendations where included</span></li></ul></section>
<section className="action-band">
<div>
<h2>Request professional should-costing support.</h2>
<p>Describe the requirement without sharing confidential drawings or proprietary information before an agreement is in place.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"CostDEX Enquiry"}} >Request a quote <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_ecosystem(){return (<main id="ecosystem" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><span>iCost Ecosystem</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>A connected professional ecosystem.</h1>
<p>Four complementary initiatives for digital cost engineering, conversational AI, knowledge and career development.</p>
<div className="actions"><Link to="/icostai" className="primary"  >Explore iCost AI <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Explore the iCost Ecosystem</h2></div>
<div className="grid grid-2"><Link to="/icostai" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 4v16 M12 5C5 0 2 8 5 11c-4 5 1 11 7 8 6 3 11-3 7-8 3-3 0-11-7-6 M5 11h4m6 0h4"/></svg></div>
<h3>iCost AI</h3>
<p>Interactive product should-cost estimation tool and CAD-enabled sheet metal workbench.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/gpt" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 4h18v13H9l-6 4z M7 9h10m-10 4h6"/></svg></div>
<h3>iCostGPT</h3>
<p>Specialized conversational assistance for cost engineering.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/knowledge-hub" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 4h4v16H3z M9 4h4v16H9z M15 5l4-1 4 15-4 1z"/></svg></div>
<h3>iCost Knowledge Hub</h3>
<p>Technical articles, references and engineering resources.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/talent" className="card clickable"  >
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2 M2 12a3 3 0 0 0 0-6m20 6a3 3 0 0 0 0-6"/></svg></div>
<h3>iCost Talent Connect</h3>
<p>Professional career and employer connections.</p><span className="link">Explore <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div></section>
<section className="action-band">
<div>
<h2>Find the right initiative.</h2>
<p>Ask about program participation or platform availability.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Ecosystem Enquiry"}} >Contact iCost Academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_gpt(){return (<main id="gpt" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/ecosystem"  >iCost Ecosystem</Link><span> / </span><span>iCostGPT</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Conversational intelligence for cost engineering.</h1>
<p>A specialized AI assistant initiative designed to support technical questions, professional learning and engineering problem-solving.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Ecosystem Enquiry"}} >Ask about availability <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>Designed for cost engineering professionals</h2></div>
<div className="grid grid-3">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10v4"/></svg></div>
<h3>Technical guidance</h3>
<p>Explore manufacturing processes and engineering methodologies.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M5 3h14v18H5z M8 7h8 M8 12h2m4 0h2m-8 4h2m4 0h2"/></svg></div>
<h3>Cost engineering assistance</h3>
<p>Support technical questions, model development and decision preparation.</p></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M3 6l9-4 9 4-9 4-9-4z M6 8v7c4 3 8 3 12 0V8 M21 7v8"/></svg></div>
<h3>Professional learning</h3>
<p>Use conversational assistance to strengthen understanding and practical skills.</p></article></div></section><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>Platform access</h3>
<p>iCostGPT is a specialized conversational AI initiative. Live access information will be announced when available.</p></div><Link to="/contact" className="secondary"  state={{category:"Ecosystem Enquiry"}} >Enquire about access <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></aside>
<section className="section ">
<div className="section-head">
<h2>Professional responsibility</h2></div>
<p>Engineering outputs and AI-assisted suggestions must be reviewed by qualified professionals. Confidential customer data should only be used in authorized systems.</p></section></main>)}
export function Page_hub(){return (<main id="hub" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/ecosystem"  >iCost Ecosystem</Link><span> / </span><span>iCost Knowledge Hub</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Engineering knowledge, designed for practice.</h1>
<p>Technical articles and a growing collection of engineering resources for professional learning.</p></div></section>
<section className="section ">
<div className="section-head">
<h2>Technical articles</h2>
<p>Explore perspectives on practical cost engineering.</p></div>
<div className="search-box">
<label htmlFor="article-search">Search articles</label><input id="article-search" type="search" placeholder="Search by topic or title…" /></div>
<div className="article-list"><Link to="/article-estimator"  className="article-tile searchable" ><span className="meta">Cost engineering</span>
<h3>Cost Engineer vs. Cost Estimator</h3>
<p>What distinguishes estimation from cost engineering in industrial practice?</p><span className="link">Read article <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/article-negotiation"  className="article-tile searchable" ><span className="meta">Negotiation</span>
<h3>Moving Beyond Supplier Price</h3>
<p>Prepare more productive supplier discussions using technical evidence.</p><span className="link">Read article <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link><Link to="/article-ai"  className="article-tile searchable" ><span className="meta">AI-enabled engineering</span>
<h3>How AI Is Changing Cost Engineering</h3>
<p>A practical look at responsible AI adoption in engineering work.</p><span className="link">Read article <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></Link></div>
<p id="article-empty" hidden>No matching articles.</p></section>
<section className="section ">
<div className="section-head">
<h2>Engineering resource library</h2>
<p>Resource collections will expand as materials are approved.</p></div>
<div className="line-list">
<article>
<h3>Technical playbooks and guides</h3>
<p>Engineering methodologies, manufacturing topics and practical references.</p></article>
<article>
<h3>Templates and checklists</h3>
<p>Structured resource collections to support consistent engineering work.</p></article>
<article>
<h3>Cost engineering tools</h3>
<p>Reference and calculation tools as they are developed and validated.</p></article>
<article>
<h3>Case studies and assessments</h3>
<p>Applied knowledge and competency practice resources.</p></article></div></section>
<section className="action-band">
<div>
<h2>Continue your professional learning.</h2>
<p>Find a program, explore certification pathways or ask about resource access.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Ecosystem Enquiry"}} >Contact the academy <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_article_estimator(){return (<main id="article-estimator" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/knowledge-hub"  >iCost Knowledge Hub</Link><span> / </span><span>Cost Engineer vs. Cost Estimator</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">Cost engineering</span>
<h1>Cost Engineer vs. Cost Estimator</h1>
<p>What distinguishes estimation from cost engineering in industrial practice?</p></div></section>
<article className="editorial">
<h2>Different questions</h2>
<p>A cost estimator typically focuses on predicting the cost of a defined product or project. A cost engineer goes further into the underlying design, material, process and manufacturing assumptions that create the cost. In practice, the roles overlap and may vary by company.</p>
<h2>A manufacturing example</h2>
<p>For a machined component, an estimate may use known manufacturing inputs and a price basis. A cost engineering review additionally asks whether the chosen material stock, machine, routing, fixture, tool life and feature tolerances are appropriate.</p>
<h2>What changes in the deliverable?</h2>
<p>Rather than returning only a cost value, a cost engineer documents assumptions, separates cost elements, highlights major drivers and considers alternate approaches. This creates a baseline that can be discussed with designers, manufacturing engineers, sourcing professionals and suppliers.</p>
<h2>The practical takeaway</h2>
<p>Develop both estimation accuracy and engineering judgment. Understand the drawing, build a transparent model and communicate the reasons behind the result.</p>
<div className="section-end"><Link to="/knowledge-hub" className="link"  >Back to Knowledge Hub <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></article></main>)}
export function Page_article_negotiation(){return (<main id="article-negotiation" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/knowledge-hub"  >iCost Knowledge Hub</Link><span> / </span><span>Moving Beyond Supplier Price</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">Negotiation</span>
<h1>Moving Beyond Supplier Price</h1>
<p>Prepare more productive supplier discussions using technical evidence.</p></div></section>
<article className="editorial">
<h2>Begin with cost transparency</h2>
<p>A quoted price is a commercial proposal, not proof of the underlying manufacturing cost. Prepare a structured review by separating material, manufacturing processes, tooling, overhead, margin and relevant commercial assumptions.</p>
<h2>Build a credible baseline</h2>
<p>Use available engineering inputs, manufacturing knowledge, volume assumptions and relevant rates. Identify data gaps and test sensitivity before presenting a cost gap.</p>
<h2>Prepare the discussion</h2>
<p>Compare the quoted scope with the modeled scope, understand supplier constraints and focus on the largest explainable gaps. Discuss manufacturing alternatives and opportunities rather than assuming every gap is an achievable saving.</p>
<h2>Use evidence responsibly</h2>
<p>A should-cost model is an informed estimate. Document uncertainty, invite clarification and maintain a collaborative negotiation approach. The goal is a defensible, commercially realistic outcome.</p>
<div className="section-end"><Link to="/knowledge-hub" className="link"  >Back to Knowledge Hub <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></article></main>)}
export function Page_article_ai(){return (<main id="article-ai" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/knowledge-hub"  >iCost Knowledge Hub</Link><span> / </span><span>How AI Is Changing Cost Engineering</span></div>
<section className="page-hero ">
<div className="page-intro"><span className="eyebrow">AI-enabled engineering</span>
<h1>How AI Is Changing Cost Engineering</h1>
<p>A practical look at responsible AI adoption in engineering work.</p></div></section>
<article className="editorial">
<h2>AI as an engineering enabler</h2>
<p>Artificial intelligence can help organize technical information, generate draft calculation approaches, structure documentation and suggest questions for engineering review. It does not automatically establish reliable manufacturing cost or validate assumptions.</p>
<h2>Start with practical workflows</h2>
<p>Begin with low-risk tasks such as creating calculation checklists, organizing a BOM structure, drafting an assumptions register or summarizing non-confidential process knowledge.</p>
<h2>Maintain quality and confidentiality</h2>
<p>Check formulas, units, process constraints and source data. Avoid sharing proprietary engineering inputs unless the organization has approved the tool and its data practices.</p>
<h2>Develop a new competency</h2>
<p>The most useful AI-enabled cost engineer combines manufacturing expertise, cost modeling fundamentals, sound engineering judgment and the ability to design and verify repeatable AI-assisted workflows.</p>
<div className="section-end"><Link to="/knowledge-hub" className="link"  >Back to Knowledge Hub <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></article></main>)}
export function Page_talent(){return (<main id="talent" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><Link to="/ecosystem"  >iCost Ecosystem</Link><span> / </span><span>iCost Talent Connect</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Connecting talent with opportunities.</h1>
<p>Career and talent connections across cost engineering, value engineering, sourcing and related professional functions.</p>
<div className="actions"><Link to="/contact" className="primary"  state={{category:"Talent Connect Enquiry"}} >Enquire about Talent Connect <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></div></section>
<section className="section ">
<div className="section-head">
<h2>For professionals and employers</h2></div>
<div className="grid grid-2">
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-2a8 8 0 0 1 16 0v2"/></svg></div>
<h3>For professionals</h3>
<p>Build your career, explore opportunities and connect with relevant professional networks.</p><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Career readiness and interview preparation</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Relevant cost engineering and sourcing opportunities</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Professional profile and future talent registration</span></li></ul><Link to="/contact" className="secondary"  state={{category:"Talent Connect Enquiry"}} >Register career interest <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></article>
<article className="card">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 21V3h16v18 M2 21h20 M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-6h4v6"/></svg></div>
<h3>For employers</h3>
<p>Connect with relevant talent and define the competencies required by your organization.</p><ul className="plain-list"><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Technical role and competency requirements</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Candidate discovery as platform access becomes available</span></li><li><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg><span>Specialist technical hiring support</span></li></ul><Link to="/contact" className="secondary"  state={{category:"Talent Connect Enquiry"}} >Discuss talent requirements <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></article></div></section>
<section className="section ">
<div className="section-head">
<h2>Specialized professional functions</h2></div>
<div className="tag-list"><span>Cost Engineering</span><span>Should-Costing</span><span>Value Engineering</span><span>Sourcing</span><span>Procurement</span><span>Supply Chain</span><span>Commodity Management</span><span>Cost Management</span></div></section><aside className="notice">
<div className="icon"><svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/></svg></div>
<div>
<h3>Technical Hiring Support</h3>
<p>For role-specific technical screening, interviews and candidate assessment, explore our corporate service.</p></div><Link to="/hiring" className="link"  >View hiring support <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></aside>
<section className="action-band">
<div>
<h2>Connect with iCost Talent Connect.</h2>
<p>Talent platform access is subject to availability; recruitment and hiring outcomes are not guaranteed.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"Talent Connect Enquiry"}} >Contact Talent Connect <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_contact({send,category}){return (<main id="contact" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><span>Contact</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Connect with iCost Academy.</h1>
<p>For individual learning, corporate requirements, CostDEX services or member support.</p></div></section>
<section className="section contact-layout">
<div className="contact-form">
<h2>Tell us what you need.</h2>
<p>Select the appropriate enquiry category.</p><form onSubmit={send} id="enquiry-form">
<label htmlFor="enquiry-category">Enquiry category</label><select defaultValue={category} id="enquiry-category" name="category"><option>General Enquiry</option><option>Program &amp; Admission Enquiry</option><option>Certification Enquiry</option><option>AICE™ Programme Enquiry</option><option>iCost AI Tool Enquiry</option><option>Workshop Enquiry</option><option>Corporate Solutions Enquiry</option><option>Corporate Training Enquiry</option><option>Capability Development Enquiry</option><option>Technical Hiring Support Enquiry</option><option>CostDEX Enquiry</option><option>Ecosystem Enquiry</option><option>Talent Connect Enquiry</option><option>Membership Support</option><option>Student Success Story</option></select>
<div className="form-grid">
<label>Full name<input name="name" required autoComplete="name" placeholder="Full name" /></label>
<label>Email address<input name="email" type="email" required autoComplete="email" placeholder="Email address" /></label>
<label>Contact number (optional)<input name="phone" type="tel" autoComplete="tel" placeholder="Country code and number" /></label>
<label>Organization (optional)<input name="organization" autoComplete="organization" placeholder="Organization" /></label></div>
<label>Requirements<textarea id="enquiry-requirements" name="requirements" rows="5" required placeholder="Tell us about your learning or business requirements."></textarea></label>
<p className="form-note">Preview: prepare a draft to copy or download. This form does not send or store information. Please do not include confidential engineering, candidate or customer data.</p><button className="primary" type="submit">Prepare enquiry draft <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></button></form><div id="draft-panel" hidden><label htmlFor="draft-text">Your enquiry draft</label><textarea id="draft-text" readOnly rows="8"></textarea><div className="actions"><button className="primary" type="button" id="copy-draft">Copy draft</button><button className="secondary" type="button" id="download-draft">Download draft</button></div><p id="draft-status" aria-live="polite"></p></div></div><aside className="contact-aside">
<h2>How can we help?</h2>
<div className="line-list">
<article>
<h3>Program &amp; certification enquiries</h3>
<p>Learning pathways, admission, duration, assessment and fees.</p></article>
<article>
<h3>Corporate solutions</h3>
<p>Customized training, capability development and technical hiring support.</p></article>
<article>
<h3>CostDEX</h3>
<p>Professional should-costing service requirements.</p></article>
<article>
<h3>Membership &amp; ecosystem</h3>
<p>Support, access and professional resources.</p></article></div>
<p className="small-note">Official contact channels and live enquiry delivery will be added before launch.</p></aside></section></main>)}
export function Page_faq(){return (<main id="faq" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><span>FAQ</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Frequently asked questions</h1>
<p>Find answers to common questions about programs, certifications, corporate services and membership.</p></div></section>
<section className="section faq-section">
<div className="section-head">
<h2>Programs &amp; admissions</h2></div>
<div className="faq-list">
<details><summary>Which program is right for me?<span>+</span></summary>
<p>Choose a pathway based on your specialization and learning objectives: Mechanical, Electronics, Electromechanical, Beyond Technical or AICE™. Contact the academy to discuss eligibility.</p></details>
<details><summary>How can I join an upcoming batch?<span>+</span></summary>
<p>Request current program, admission and batch information using Contact.</p></details>
<details><summary>Are the programs practical?<span>+</span></summary>
<p>The learning approach combines technical knowledge, practical assignments, mentorship and applicable competency assessments.</p></details></div></section>
<section className="section faq-section">
<div className="section-head">
<h2>Certifications &amp; assessment</h2></div>
<div className="faq-list">
<details><summary>What are the three certification levels?<span>+</span></summary>
<p>Level 1 CEA™ — Cost Engineering Associate; Level 2 CEP™ — Cost Engineering Practitioner; Level 3 CEE™ — Cost Engineering Expert.</p></details>
<details><summary>Is AICE™ a fourth certification level?<span>+</span></summary>
<p>No. AICE™ is a dedicated 12-month AI-Enabled Cost Engineering mentorship program with 20 planned modules.</p></details>
<details><summary>Is the Professional Diploma available?<span>+</span></summary>
<p>The Professional Diploma in Cost Engineering is an upcoming program.</p></details>
<details><summary>How do I verify a certificate?<span>+</span></summary>
<p>Contact the academy for verification support. Online verification requires an authorized certificate registry.</p></details></div></section>
<section className="section faq-section">
<div className="section-head">
<h2>Fees &amp; enrollment</h2></div>
<div className="faq-list">
<details><summary>Where can I find the latest fees and payment options?<span>+</span></summary>
<p>Request the current information for your program or service from the academy.</p></details>
<details><summary>What are the cancellation and refund terms?<span>+</span></summary>
<p>Confirm the applicable approved terms with the academy before enrollment.</p></details></div></section>
<section className="section faq-section">
<div className="section-head">
<h2>Corporate Solutions &amp; CostDEX</h2></div>
<div className="faq-list">
<details><summary>What support do you provide to organizations?<span>+</span></summary>
<p>Corporate Training, Capability Development, Technical Hiring Support and professional should-costing services through CostDEX.</p></details>
<details><summary>How do I request a corporate proposal?<span>+</span></summary>
<p>Select the relevant Corporate Solutions category in Contact and describe the intended scope.</p></details>
<details><summary>How can we share confidential drawings for CostDEX?<span>+</span></summary>
<p>First agree an appropriate confidentiality process. Do not upload confidential data through the public enquiry form.</p></details></div></section>
<section className="section faq-section">
<div className="section-head">
<h2>iCost Ecosystem &amp; membership</h2></div>
<div className="faq-list">
<details><summary>What is the difference between AICE™ and iCost AI?<span>+</span></summary>
<p>AICE™ is a 12-month AI-Enabled Cost Engineering mentorship program under Programs. iCost AI is the product should-cost estimation tool under iCost Ecosystem.</p></details>
<details><summary>What is the difference between iCost AI and iCostGPT?<span>+</span></summary>
<p>iCost AI is the interactive product should-cost estimation tool. iCostGPT is a separate specialized conversational AI assistant initiative.</p></details>
<details><summary>What is iCost Knowledge Hub?<span>+</span></summary>
<p>A collection of technical articles and engineering resources.</p></details>
<details><summary>Does iCost Talent Connect guarantee employment?<span>+</span></summary>
<p>No. It is designed to connect professionals and employers; hiring decisions remain with employers.</p></details>
<details><summary>How can I access my member account?<span>+</span></summary>
<p>Use Member Login to access your account. Contact the academy for member access support.</p></details></div></section>
<section className="action-band">
<div>
<h2>Need further information?</h2>
<p>Contact the academy with your specific requirements.</p></div>
<div className="actions"><Link to="/contact" className="light"  state={{category:"General Enquiry"}} >Contact us <svg className="" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></Link></div></section></main>)}
export function Page_policies(){return (<main id="policies" className="page">
<div className="breadcrumb"><Link to="/"  >Home</Link><span> / </span><span>Policies</span></div>
<section className="page-hero ">
<div className="page-intro">
<h1>Website &amp; academy policies</h1>
<p>Official policy documents are required before public launch.</p></div></section>
<section className="section ">
<div className="section-head">
<h2>Policy documents</h2>
<p>Approved terms will be supplied by the academy. No policy terms have been fabricated.</p></div>
<div className="line-list">
<article>
<h3>Privacy Policy</h3>
<p>Personal information and data-handling requirements.</p></article>
<article>
<h3>Terms &amp; Conditions</h3>
<p>Website, program and professional service terms.</p></article>
<article>
<h3>Refund &amp; Cancellation Policy</h3>
<p>Applicable enrollment, payment and cancellation conditions.</p></article>
<article>
<h3>Membership &amp; Certification Policies</h3>
<p>Access, assessment, qualification and certificate requirements.</p></article></div></section></main>)}
export const pages={
"/": {Page:Page_home,title:"Home",parent:"/"},
"/about": {Page:Page_about,title:"About",parent:"/about"},
"/success": {Page:Page_success,title:"Student Success Stories",parent:"/about"},
"/services": {Page:Page_services,title:"Services",parent:"/services"},
"/programs": {Page:Page_programs,title:"Programs",parent:"/services"},
"/mechanical": {Page:Page_mechanical,title:"Mechanical Cost Engineering",parent:"/services"},
"/electronics": {Page:Page_electronics,title:"Electronics Cost Engineering",parent:"/services"},
"/electromechanical": {Page:Page_electromechanical,title:"Electromechanical Cost Engineering",parent:"/services"},
"/beyond": {Page:Page_beyond,title:"Beyond Technical",parent:"/services"},
"/aice": {Page:Page_aice,title:"AICE™ — AI-Enabled Cost Engineering",parent:"/services"},
"/certifications": {Page:Page_certifications,title:"Certifications",parent:"/services"},
"/cea": {Page:Page_cea,title:"CEA™ — Cost Engineering Associate",parent:"/services"},
"/cep": {Page:Page_cep,title:"CEP™ — Cost Engineering Practitioner",parent:"/services"},
"/cee": {Page:Page_cee,title:"CEE™ — Cost Engineering Expert",parent:"/services"},
"/diploma": {Page:Page_diploma,title:"Professional Diploma",parent:"/services"},
"/corporate": {Page:Page_corporate,title:"Corporate Solutions",parent:"/services"},
"/corporate-training": {Page:Page_corporate_training,title:"Corporate Training",parent:"/services"},
"/capability": {Page:Page_capability,title:"Capability Development",parent:"/services"},
"/hiring": {Page:Page_hiring,title:"Technical Hiring Support",parent:"/services"},
"/costdex": {Page:Page_costdex,title:"CostDEX",parent:"/services"},
"/ecosystem": {Page:Page_ecosystem,title:"iCost Ecosystem",parent:"/ecosystem"},
"/gpt": {Page:Page_gpt,title:"iCostGPT",parent:"/ecosystem"},
"/knowledge-hub": {Page:Page_hub,title:"iCost Knowledge Hub",parent:"/ecosystem"},
"/article-estimator": {Page:Page_article_estimator,title:"Cost Engineer vs. Cost Estimator",parent:"/ecosystem"},
"/article-negotiation": {Page:Page_article_negotiation,title:"Moving Beyond Supplier Price",parent:"/ecosystem"},
"/article-ai": {Page:Page_article_ai,title:"How AI Is Changing Cost Engineering",parent:"/ecosystem"},
"/talent": {Page:Page_talent,title:"iCost Talent Connect",parent:"/ecosystem"},
"/contact": {Page:Page_contact,title:"Contact",parent:"/contact"},
"/faq": {Page:Page_faq,title:"FAQ",parent:"/faq"},
"/policies": {Page:Page_policies,title:"Policies",parent:"/policies"}
}