import { Layers, Brain } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, Compass, Crown, Diamond, Gift, ShoppingBag, UserPlus, BrainCircuit, Calculator, ChevronDown, Handshake, Info, Lightbulb, Network, Search, Settings2, Target, X } from 'lucide-react';
import catalogue from './catalogue.json';
import './KnowledgeHubPage.css';

const statNumberFormat = new Intl.NumberFormat('en-US');

function AnimatedStatNumber({ value, suffix = '+' }) {
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const duration = 1300;
    const start = performance.now();
    let frameId;

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frameId = requestAnimationFrame(update);
    }

    setCount(0);
    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <strong>{statNumberFormat.format(count)}{suffix}</strong>;
}

const disciplines = [
  ['Cost Engineering Hub', 'Manufacturing economics, cost drivers and estimation', Settings2],
  ['Should-Costing Hub', 'Bottom-up costing, models and process knowledge', Calculator],
  ['Strategic Sourcing Hub', 'Supplier economics, negotiation and procurement', Handshake],
  ['VAVE & DFMA Hub', 'Value engineering, functional analysis and design', Lightbulb],
  ['Career & Interview Mastery Hub', 'Technical interviews, career growth and assessments', Target],
  ['AI Cost Engineering', '20 AI resources across all five disciplines · Membership', BrainCircuit],
];

const tiers = [
  {
    name: 'Free',
    icon: Gift,
    subtitle: '10 curated starter resources',
    description: 'Available to first-time visitors after completing a short professional profile.',
    features: ['10 free resources across knowledge domains', 'Basic details and email registration', 'Preview access to selected resources'],
    action: 'Explore 10 free resources',
  },
  {
    name: 'Membership',
    icon: Crown,
    subtitle: 'Annual membership',
    description: 'Unlock the Membership library at no additional per-resource charge while your membership is active.',
    features: ['Member-only articles, white papers and e-books', 'Included templates, calculators and assessments', 'Premium products require a separate purchase'],
    action: 'Explore member library',
  },
  {
    name: 'Premium',
    icon: Diamond,
    subtitle: 'Access selected resources',
    description: 'Purchase advanced resources individually with an active membership.',
    features: ['Advanced e-books and specialist toolkits', 'Professional costing models and templates', 'Requires active membership and separate purchase'],
    action: 'Explore premium catalogue',
  },
];

const membershipJourney = [
  ['Discover', Compass],
  ['Free registration', UserPlus],
  ['Annual membership', Crown],
  ['Included resources', BookOpen],
  ['Optional premium purchase', ShoppingBag],
];

const types = ['All Resources', ...new Set(catalogue.map(({ type }) => type))];
const pageSize = 12;

const accessIcons = { Free: Gift, Membership: Crown, Premium: Diamond };

function ResourceCard({ resource }) {
  const cardRef = useRef(null);
  const { title, type, access, discipline, description } = resource;
  const AccessIcon = accessIcons[access];

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const card = cardRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.15) return;
      card.dataset.entered = 'true';
      observer.disconnect();
    }, { threshold: 0.15 });

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={cardRef} className="kh-resource-card">
      <div className="kh-resource-meta">
        <span className="kh-resource-format">{type}</span>
        <span className={'kh-resource-badge kh-resource-badge-' + access.toLowerCase()}>
          {AccessIcon && <AccessIcon size={14} aria-hidden="true" />}{access}
        </span>
      </div>
      <h3>{title}</h3>
      <details className="kh-resource-preview">
        <summary>Preview resource <ChevronDown size={17} aria-hidden="true" /></summary>
        <div className="kh-preview-panel">
          <p className="kh-preview-discipline">{disciplines[discipline][0]}</p>
          <p>{description}</p>
        </div>
      </details>
    </article>
  );
}

export default function KnowledgeHubPage() {
  const disciplinesRef = useRef(null);
  const membershipRef = useRef(null);
  const libraryRef = useRef(null);
  const catalogueRef = useRef(null);
  const searchRef = useRef(null);
  const tabsRef = useRef(null);
  const [discipline, setDiscipline] = useState('');
  const [type, setType] = useState(types[0]);
  const [access, setAccess] = useState('');
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState('');
  const [limit, setLimit] = useState(pageSize);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.closest('section').dataset.entered = 'true';
        observer.unobserve(target);
      }
    });

    observer.observe(disciplinesRef.current.querySelector('.kh-discipline-heading'));
    observer.observe(libraryRef.current.querySelector('.kh-library-heading'));
    observer.observe(catalogueRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.dataset.entered = 'true';
        observer.unobserve(target);
      }
    });

    membershipRef.current.querySelectorAll('[data-animate]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const active = tabs.querySelector('[aria-pressed="true"]');

    function positionIndicator() {
      tabs.style.setProperty('--kh-tab-x', `${active.offsetLeft}px`);
      tabs.style.setProperty('--kh-tab-y', `${active.offsetTop}px`);
      tabs.style.setProperty('--kh-tab-width', `${active.offsetWidth}px`);
      tabs.style.setProperty('--kh-tab-height', `${active.offsetHeight}px`);
      tabs.dataset.indicator = 'true';
    }

    positionIndicator();
    if (!('ResizeObserver' in window)) {
      window.addEventListener('resize', positionIndicator);
      return () => window.removeEventListener('resize', positionIndicator);
    }

    const observer = new ResizeObserver(positionIndicator);
    observer.observe(tabs);
    for (const button of tabs.querySelectorAll('button')) observer.observe(button);
    return () => observer.disconnect();
  }, [type]);

  const query = search.trim().toLowerCase();
  const matches = catalogue.filter((entry) => (
    (discipline === '' || entry.discipline === Number(discipline)) &&
    (type === types[0] || entry.type === type) &&
    (!access || entry.access === access) &&
    [entry.title, entry.description, entry.type, disciplines[entry.discipline][0]].join(' ').toLowerCase().includes(query)
  ));
  if (order === 'title') matches.sort((first, second) => first.title.localeCompare(second.title));

  function updateFilter(setFilter, value) {
    setFilter(value);
    setLimit(pageSize);
  }

  function browseWith(setFilter, value) {
    setDiscipline('');
    setType(types[0]);
    setAccess('');
    setSearch('');
    updateFilter(setFilter, value);
  }

  return (
    <main className="knowledge-hub" id="main-content">
      {/* =========================================================================
          SECTION 1: HERO BANNER (IDENTICAL SIGNATURE & STRUCTURE AS PROGRAMS PAGE)
          ========================================================================= */}
      <section
        aria-label="Knowledge Hub at iCost Academy"
        className="hero-carousel-section"
        id="hero"
      >
        <div className="carousel-images-container">
          <div
            className="carousel-slide active"
            style={{ backgroundImage: 'url(/assets/images/knowledge_hub_new_banner.png)' }}
          >
            <div className="carousel-overlay"></div>
            <div className="carousel-content container">
              <div className="content-block">
                <span className="eyebrow">Professional Cost Engineering Knowledge Hub</span>
                <h1 className="headline">Knowledge that builds practical, real-world capability.</h1>
                <p className="description">
                  Explore cost engineering, should-costing, strategic sourcing, value engineering and career development. Discover practical knowledge, tools, templates, e-books, white papers and assessments in one place.
                </p>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a
                    className="cta-link"
                    href="#knowledge-guides"
                    onClick={(e) => {
                      e.preventDefault();
                      if (libraryRef.current) libraryRef.current.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Browse resources <ArrowRight aria-hidden="true" />
                  </a>
                  <a
                    className="cta-link cta-link-outline"
                    href="#kh-disciplines"
                    onClick={(e) => {
                      e.preventDefault();
                      if (disciplinesRef.current) disciplinesRef.current.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      flexDirection: 'row',
                      gap: '10px'
                    }}
                  >
                    Explore Disciplines <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Stats Inside Hero Banner (Matching Programs 4-Metric Bar) */}
            <ul className="hero-banner-stats" aria-label="Knowledge Hub key metrics" role="list">
              <li>
                <div className="stat-value-group">
                  <Layers aria-hidden="true" />
                  <AnimatedStatNumber value={150} suffix="+" />
                </div>
                <span className="stat-label">
                  Planned Knowledge<br />Resources
                </span>
              </li>
              <li>
                <div className="stat-value-group">
                  <Brain aria-hidden="true" />
                  <AnimatedStatNumber value={20} suffix="+" />
                </div>
                <span className="stat-label">
                  AI Cost Engineering<br />Models &amp; Tools
                </span>
              </li>
              <li>
                <div className="stat-value-group">
                  <Gift aria-hidden="true" />
                  <AnimatedStatNumber value={10} suffix="" />
                </div>
                <span className="stat-label">
                  Free Curated<br />Starter Resources
                </span>
              </li>
              <li>
                <div className="stat-value-group">
                  <Compass aria-hidden="true" />
                  <AnimatedStatNumber value={5} suffix="" />
                </div>
                <span className="stat-label">
                  Specialist Knowledge<br />Hub Disciplines
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section ref={disciplinesRef} className="kh-container kh-section kh-disciplines" aria-labelledby="kh-disciplines">
        <header className="kh-discipline-heading">
          <h2 id="kh-disciplines">Five knowledge hubs + <span>AI Cost Engineering</span></h2>
          <p>Choose a discipline to explore its resource library.</p>
        </header>
        <div className="kh-discipline-grid">
          {disciplines.map(([name, description, Icon], index) => (
            <a key={name} className="kh-discipline" style={{ '--kh-card-index': index }} href="#knowledge-guides" onClick={() => browseWith(setDiscipline, String(index))}>
              <span className="kh-discipline-icon"><Icon size={24} aria-hidden="true" /></span>
              <span className="kh-discipline-art" aria-hidden="true">
                {Icon === BrainCircuit ? <Network size={86} strokeWidth={1} /> : <Icon size={86} strokeWidth={1} />}
              </span>
              <h3>{name}</h3>
              <p>{description}</p>
              <ArrowUpRight className="kh-discipline-arrow" size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section ref={membershipRef} className="kh-container kh-section kh-membership" aria-labelledby="kh-access">
        <header className="kh-membership-heading" data-animate>
          <h2 id="kh-access">Discover freely. <span>Grow with membership.</span></h2>
          <p>Explore 10 free starter resources, unlock the member library with an annual membership, and purchase advanced premium resources separately.</p>
        </header>
        <div className="kh-tier-grid">
          {tiers.map(({ name, icon: Icon, subtitle, description, features, action }, index) => (
            <article key={name} className={'kh-tier kh-tier-' + name.toLowerCase()} style={{ '--kh-tier-order': index }} data-animate>
              <span className="kh-tier-icon"><Icon size={25} aria-hidden="true" /></span>
              <h3>{name}</h3>
              <p className="kh-tier-subtitle">{subtitle}</p>
              <p className="kh-tier-description">{description}</p>
              <ul>
                {features.map((feature) => (
                  <li key={feature}><Check size={15} aria-hidden="true" /><span>{feature}</span></li>
                ))}
              </ul>
              <a className="kh-tier-action" href="#knowledge-guides" onClick={() => browseWith(setAccess, name)}>
                {action}<ArrowRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <ol className="kh-journey" aria-label="Membership journey" data-animate>
          {membershipJourney.map(([label, Icon], index) => (
            <li key={label} style={{ '--kh-step-order': index }}>
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
              {index < membershipJourney.length - 1 && <ArrowRight className="kh-journey-arrow" size={14} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </section>

      <section ref={libraryRef} className="kh-container kh-library" id="knowledge-guides" aria-labelledby="kh-guides-title">
        <div className="kh-library-heading">
          <h2 id="kh-guides-title">All <span>Knowledge Resources</span></h2>
          <div className="kh-search">
            <Search size={19} aria-hidden="true" />
            <input ref={searchRef} type="search" aria-label="Search resources" placeholder="Search topics, e-books, templates…" value={search} onChange={(event) => updateFilter(setSearch, event.target.value)} />
            {search && (
              <button type="button" aria-label="Clear search" onClick={() => {
                updateFilter(setSearch, '');
                searchRef.current.focus();
              }}><X size={17} aria-hidden="true" /></button>
            )}
          </div>
        </div>
        <div ref={tabsRef} className="kh-filters" role="group" aria-label="Filter by resource type">
          {types.map((item) => (
            <button key={item} type="button" aria-pressed={type === item} onClick={() => updateFilter(setType, item)}>{item}</button>
          ))}
        </div>
        <div className="kh-selects">
          <label>Discipline
            <select value={discipline} onChange={(event) => updateFilter(setDiscipline, event.target.value)}>
              <option value="">All disciplines</option>
              {disciplines.map(([name], index) => <option key={name} value={index}>{name}</option>)}
            </select>
          </label>
          <label>Access
            <select value={access} onChange={(event) => updateFilter(setAccess, event.target.value)}>
              <option value="">All access levels</option>
              {tiers.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>Sort by
            <select value={order} onChange={(event) => updateFilter(setOrder, event.target.value)}>
              <option value="">Featured order</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
        </div>
        <p className="kh-result-count" role="status">
          Showing <span key={Math.min(limit, matches.length)}>{Math.min(limit, matches.length)}</span> of {matches.length} matching resources · {catalogue.length} planned
        </p>
        <div className="kh-guide-grid">
          {matches.slice(0, limit).map((resource) => (
            <ResourceCard key={resource.title} resource={resource} />
          ))}
        </div>
        {matches.length > limit && (
          <button className="kh-reset kh-more" type="button" onClick={() => setLimit(limit + pageSize)}>
            Show more resources <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
        {matches.length === 0 && <button className="kh-reset" type="button" onClick={() => browseWith(setSearch, '')}>Clear search and filters</button>}
      </section>

      <div className="kh-container">
        <section ref={catalogueRef} className="kh-catalogue" aria-labelledby="kh-catalogue-title">
          <div className="kh-catalogue-copy">
            <h2 id="kh-catalogue-title">About this catalogue</h2>
            <p>
              <span>Browse by discipline or resource format.</span>{' '}
              <span>AI Cost Engineering brings together <strong>20 planned membership resources</strong> across all five disciplines.</span>
            </p>
          </div>
          <div className="kh-catalogue-note">
            <span className="kh-catalogue-note-icon"><Info size={23} aria-hidden="true" /></span>
            <p>This is a preview of the proposed catalogue. Registration, member login, downloads and checkout are planned.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
