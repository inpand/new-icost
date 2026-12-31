import { GlobeIcon } from '../components/Icons'

export const supportEmail = 'support@icostacademy.com'

const icons = {
  Phone: <path d="M4 2h4l2 6-3 2a16 16 0 0 0 7 7l2-3 6 2v4a2 2 0 0 1-2 2A19 19 0 0 1 2 4a2 2 0 0 1 2-2Z" />,
  Email: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 6 9-6" /></>,
  Address: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
}

function ContactCard({ title, children }) {
  const icon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      {icons[title]}
    </svg>
  )
  return (
    <article className={'detail-card detail-' + title.toLowerCase()}>
      <div className="detail-mark" aria-hidden="true">{title === 'Address' ? <GlobeIcon /> : icon}</div>
      <h3><span>{icon}</span>{title}</h3>
      {children}
    </article>
  )
}

export default function ContactDetails() {
  return (
    <section className="contact-details">
      <h2>Contact <span>Details</span></h2>
      <div className="detail-grid">
        <ContactCard title="Phone">
          <div><strong>Canada</strong><a href="tel:+17787149838">+1 778 714 9838</a></div>
          <div><strong>India</strong><a href="tel:+918072894115">+91 80728 94115</a></div>
        </ContactCard>
        <ContactCard title="Email">
          <strong>General enquiries</strong>
          <a href={'mailto:' + supportEmail}>{supportEmail}</a>
          <div><a className="secondary" href="#enquiry-form">Send an enquiry</a></div>
        </ContactCard>
        <ContactCard title="Address">
          <div className="detail-locations">
            <div>
              <strong>Canada</strong>
              <p>6511 Sussex Avenue<br />Burnaby, British Columbia,<br />Canada</p>
              <a className="secondary" href="https://www.google.com/maps/search/?api=1&query=6511+Sussex+Avenue+Burnaby+BC+Canada">View location</a>
            </div>
            <div>
              <strong>India</strong>
              <p>Mangadu, Chennai<br />Tamil Nadu, India</p>
              <a className="secondary" href="https://www.google.com/maps/search/?api=1&query=Mangadu+Chennai+Tamil+Nadu+India">View area</a>
            </div>
          </div>
        </ContactCard>
      </div>
    </section>
  )
}
