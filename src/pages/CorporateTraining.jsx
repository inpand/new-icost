import { TargetIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import { CircleCheck, Compass, Cpu, Wrench, Zap } from 'lucide-react'
import { service, domains, packages } from './corporateTraining.json'
import { OfferCard, EnquiryLink } from '../components/CorporateOffer'
import ActionLink from '../components/ActionLink'

const icons = { mechanical: Wrench, electronics: Cpu, electromechanical: Zap, cve: Compass }

function DomainCard({ domain }) {
  const Icon = icons[domain.id]
  return (
    <article className="training-card training-domain">
      <div className="training-row">
        <span className="training-icon"><Icon aria-hidden="true" /></span>
        <span className="training-tag">{domain.domainCode} &middot; {domain.category}</span>
      </div>
      <h3>{domain.title}</h3>
      <p>{domain.desc}</p>
      <div className="training-row training-capabilities">
        <strong>Included modules &amp; capabilities</strong>
        <span>{domain.modules.length} Core Areas</span>
      </div>
      <ul>
        {domain.modules.map(name => (
          <li key={name}><CircleCheck aria-hidden="true" />{name}</li>
        ))}
      </ul>
      <EnquiryLink
        category="Certification Enquiry"
        requirements={'I would like to explore the ' + domain.title + ' specialization.'}
      >
        Explore Specialization
      </EnquiryLink>
    </article>
  )
}

export default function CorporateTraining() {
  return (
    <main id="corporate-training" className="page">
      <Breadcrumb>
        <Link to="/corporate">Corporate Solutions</Link>
        <span> / </span>
        <span>Corporate Training</span>
      </Breadcrumb>
      <div className="training-intro">
        <Banner>
          <div className="page-intro">
            <h1>Customized technical training</h1>
            <p>
              Develop focused technical capability in your engineering and
              commercial teams.
            </p>
            <div className="actions">
              <ActionLink
                to="/contact"
                variant="primary"
                category={'Corporate Training Enquiry'}
              >
                Request scope and pricing
              </ActionLink>
            </div>
          </div>
        </Banner>
        <div className="training-service">
          <OfferCard offer={service} />
        </div>
      </div>
      <section className="training-block" aria-labelledby="training-disciplines">
        <header>
          <span>03 &middot; Engineering Disciplines</span>
          <h2 id="training-disciplines">Choose Your Technical Specialization</h2>
          <p>
            Certification curricula are rooted in granular manufacturing reality.
            Candidates specialize in a primary commodity discipline during practical
            bottom-up modeling phases.
          </p>
        </header>
        <div className="training-domains">
          {domains.map(domain => <DomainCard key={domain.id} domain={domain} />)}
        </div>
      </section>
      <section className="training-block training-packages" aria-labelledby="training-packages">
        <header>
          <span>04 &middot; Customized Packages</span>
          <h2 id="training-packages">Solutions aligned with your business priorities</h2>
          <p>
            Modular, targeted cost capability packages for engineering, procurement,
            and executive leadership teams.
          </p>
        </header>
        <div className="training-offers">
          {packages.map(offer => <OfferCard key={offer.code} offer={offer} />)}
        </div>
      </section>
      <aside className="notice">
        <div className="icon">
          <TargetIcon />
        </div>
        <div>
          <h3>Flexible engagement</h3>
          <p>
            Indicative duration: 1–5 days / customized. Scope, timeline and
            pricing are agreed with each organization.
          </p>
        </div>
      </aside>
      <section className="action-band">
        <div>
          <h2>Request scope and pricing.</h2>
          <p>Tell us your requirements, team context and desired outcomes.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Corporate Training Enquiry'}
          >
            Request a proposal
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
