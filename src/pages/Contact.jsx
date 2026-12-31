import ContactDetails, { supportEmail } from './ContactDetails'
import { ArrowIcon } from '../components/Icons'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import { useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
export default function Contact() {
  const category = useLocation().state?.category
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState('')
  const panel = useRef(null),
    text = useRef(null)
  useEffect(() => {
    if (draft) panel.current.scrollIntoView({ block: 'nearest' })
  }, [draft])
  function send(event) {
    event.preventDefault()
    setDraft(
      Array.from(
        new FormData(event.currentTarget),
        ([key, value]) => key + ': ' + value,
      ).join('\n'),
    )
    setStatus('')
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft)
      setStatus('Copied')
    } catch {
      text.current?.select()
      setStatus('Select Copy to copy the draft.')
    }
  }
  function download() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([draft], { type: 'text/plain' }))
    link.download = 'enquiry.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  return (
    <main id="contact">
      <div className="page">
      <Breadcrumb>
        <span>Contact</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">Connect with us</span>
          <h1>Let’s connect. <span>Let’s create value.</span></h1>
          <p>
            Have a question about our programs, certifications or corporate learning solutions?
            <br />
            Connect with iCost Academy in Canada or India.
          </p>
          <div className="actions">
            <a className="primary" href="#enquiry-form">Send an enquiry</a>
            <a className="secondary" href={'mailto:' + supportEmail + '?subject=iCost%20Academy%20Enquiry'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m3 6 9 6 9-6" />
              </svg>
              Email us
            </a>
          </div>
        </div>
      </Banner>
      <ContactDetails />
      <section className="section contact-layout">
        <div className="contact-form">
          <h2>Tell us what you need.</h2>
          <p>Select the appropriate enquiry category.</p>
          <form onSubmit={send} id="enquiry-form">
            <label htmlFor="enquiry-category">Enquiry category</label>
            <select
              defaultValue={category}
              id="enquiry-category"
              name="category"
            >
              <option>General Enquiry</option>
              <option>Program &amp; Admission Enquiry</option>
              <option>Certification Enquiry</option>
              <option>AICE™ Programme Enquiry</option>
              <option>iCost AI Tool Enquiry</option>
              <option>Workshop Enquiry</option>
              <option>Corporate Solutions Enquiry</option>
              <option>Corporate Training Enquiry</option>
              <option>Capability Development Enquiry</option>
              <option>Technical Hiring Support Enquiry</option>
              <option>CostDEX Enquiry</option>
              <option>Ecosystem Enquiry</option>
              <option>Talent Connect Enquiry</option>
              <option>Membership Support</option>
              <option>Student Success Story</option>
            </select>
            <div className="form-grid">
              <label>
                Full name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email address"
                />
              </label>
              <label>
                Contact number (optional)
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Country code and number"
                />
              </label>
              <label>
                Organization (optional)
                <input
                  name="organization"
                  autoComplete="organization"
                  placeholder="Organization"
                />
              </label>
            </div>
            <label>
              Requirements
              <textarea
                id="enquiry-requirements"
                name="requirements"
                rows="5"
                required
                placeholder="Tell us about your learning or business requirements."
              ></textarea>
            </label>
            <p className="form-note">
              Preview: prepare a draft to copy or download. This form does not
              send or store information. Please do not include confidential
              engineering, candidate or customer data.
            </p>
            <button className="primary" type="submit">
              Prepare enquiry draft <ArrowIcon />
            </button>
          </form>
          <div id="draft-panel" ref={panel} hidden={!draft}>
            <label htmlFor="draft-text">Your enquiry draft</label>
            <textarea
              id="draft-text"
              value={draft}
              ref={text}
              readOnly
              rows="8"
            ></textarea>
            <div className="actions">
              <button
                className="primary"
                type="button"
                id="copy-draft"
                onClick={copy}
              >
                Copy draft
              </button>
              <button
                className="secondary"
                type="button"
                id="download-draft"
                onClick={download}
              >
                Download draft
              </button>
            </div>
            <p id="draft-status" aria-live="polite">
              {status}
            </p>
          </div>
        </div>
        <aside className="contact-aside">
          <h2>How can we help?</h2>
          <div className="line-list">
            <article>
              <h3>Program &amp; certification enquiries</h3>
              <p>
                Learning pathways, admission, duration, assessment and fees.
              </p>
            </article>
            <article>
              <h3>Corporate solutions</h3>
              <p>
                Customized training, capability development and technical hiring
                support.
              </p>
            </article>
            <article>
              <h3>CostDEX</h3>
              <p>Professional should-costing service requirements.</p>
            </article>
            <article>
              <h3>Membership &amp; ecosystem</h3>
              <p>Support, access and professional resources.</p>
            </article>
          </div>
          <p className="small-note">
            Live enquiry delivery will be added
            before launch.
          </p>
        </aside>
      </section>
      </div>
    </main>
  )
}
