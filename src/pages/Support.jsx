import { Link } from 'react-router-dom'
export default function Support({ verify = false }) {
  const base = import.meta.env.VITE_PORTAL_URL
  const title = verify ? 'Certificate verification' : 'Member login'
  return (
    <main className="page">
      <section className="page-hero">
        <h1>{title}</h1>
        {base && (
          <a
            className="primary"
            href={new URL(verify ? '/verify' : '/login', base).href}
          >
            {title}
          </a>
        )}
        <Link
          className="secondary"
          // to="/contact"
          state={{
            category: verify ? 'Certification Enquiry' : 'Membership Support',
          }}
        >
          {verify ? 'Request verification' : 'Request member support'}
        </Link>
      </section>
    </main>
  )
}
