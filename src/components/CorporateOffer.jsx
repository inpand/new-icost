import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import '../styles/corporateTraining.css'

export function EnquiryLink({ category, requirements, children }) {
  return (
    <Link className="training-link" to="/contact" state={{ category, requirements }}>
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  )
}

export function OfferCard({ offer, category = 'Corporate Training Enquiry' }) {
  return (
    <article className="training-card training-offer">
      <div className="training-row">
        <span className="training-tag">{offer.label}</span>
        <span className="training-status">{offer.status}</span>
      </div>
      <h3>{offer.title}</h3>
      <p>{offer.description}</p>
      <span className="training-duration"><Clock aria-hidden="true" />{offer.duration}</span>
      <dl>
        <dt>{offer.detailLabel}</dt>
        <dd>{offer.detail}</dd>
        <dt>Outcome</dt>
        <dd>{offer.outcome}</dd>
      </dl>
      <small>{offer.note}</small>
      <EnquiryLink
        category={category}
        requirements={'Please share the scope and pricing for ' + offer.code + ' - ' + offer.title + '.'}
      >
        Request scope &amp; pricing
      </EnquiryLink>
    </article>
  )
}
