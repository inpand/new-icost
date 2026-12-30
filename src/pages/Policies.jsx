import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
export default function Policies() {
  return (
    <main id="policies" className="page">
      <Breadcrumb>
        <span>Policies</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Website &amp; academy policies</h1>
          <p>Official policy documents are required before public launch.</p>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Policy documents</h2>
          <p>
            Approved terms will be supplied by the academy. No policy terms have
            been fabricated.
          </p>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Privacy Policy</h3>
            <p>Personal information and data-handling requirements.</p>
          </article>
          <article>
            <h3>Terms &amp; Conditions</h3>
            <p>Website, program and professional service terms.</p>
          </article>
          <article>
            <h3>Refund &amp; Cancellation Policy</h3>
            <p>Applicable enrollment, payment and cancellation conditions.</p>
          </article>
          <article>
            <h3>Membership &amp; Certification Policies</h3>
            <p>
              Access, assessment, qualification and certificate requirements.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
