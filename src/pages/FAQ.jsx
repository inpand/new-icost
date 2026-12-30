import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ActionLink from '../components/ActionLink'
export default function FAQ() {
  return (
    <main id="faq" className="page">
      <Breadcrumb>
        <span>FAQ</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Frequently asked questions</h1>
          <p>
            Find answers to common questions about programs, certifications,
            corporate services and membership.
          </p>
        </div>
      </Banner>
      <section className="section faq-section">
        <SectionHeading>
          <h2>Programs &amp; admissions</h2>
        </SectionHeading>
        <div className="faq-list">
          <details>
            <summary>
              Which program is right for me?<span>+</span>
            </summary>
            <p>
              Choose a pathway based on your specialization and learning
              objectives: Mechanical, Electronics, Electromechanical, Beyond
              Technical or AICE™. Contact the academy to discuss eligibility.
            </p>
          </details>
          <details>
            <summary>
              How can I join an upcoming batch?<span>+</span>
            </summary>
            <p>
              Request current program, admission and batch information using
              Contact.
            </p>
          </details>
          <details>
            <summary>
              Are the programs practical?<span>+</span>
            </summary>
            <p>
              The learning approach combines technical knowledge, practical
              assignments, mentorship and applicable competency assessments.
            </p>
          </details>
        </div>
      </section>
      <section className="section faq-section">
        <SectionHeading>
          <h2>Certifications &amp; assessment</h2>
        </SectionHeading>
        <div className="faq-list">
          <details>
            <summary>
              What are the three certification levels?<span>+</span>
            </summary>
            <p>
              Level 1 CEA™ — Cost Engineering Associate; Level 2 CEP™ — Cost
              Engineering Practitioner; Level 3 CEE™ — Cost Engineering Expert.
            </p>
          </details>
          <details>
            <summary>
              Is AICE™ a fourth certification level?<span>+</span>
            </summary>
            <p>
              No. AICE™ is a dedicated 12-month AI-Enabled Cost Engineering
              mentorship program with 20 planned modules.
            </p>
          </details>
          <details>
            <summary>
              Is the Professional Diploma available?<span>+</span>
            </summary>
            <p>
              The Professional Diploma in Cost Engineering is an upcoming
              program.
            </p>
          </details>
          <details>
            <summary>
              How do I verify a certificate?<span>+</span>
            </summary>
            <p>
              Contact the academy for verification support. Online verification
              requires an authorized certificate registry.
            </p>
          </details>
        </div>
      </section>
      <section className="section faq-section">
        <SectionHeading>
          <h2>Fees &amp; enrollment</h2>
        </SectionHeading>
        <div className="faq-list">
          <details>
            <summary>
              Where can I find the latest fees and payment options?
              <span>+</span>
            </summary>
            <p>
              Request the current information for your program or service from
              the academy.
            </p>
          </details>
          <details>
            <summary>
              What are the cancellation and refund terms?<span>+</span>
            </summary>
            <p>
              Confirm the applicable approved terms with the academy before
              enrollment.
            </p>
          </details>
        </div>
      </section>
      <section className="section faq-section">
        <SectionHeading>
          <h2>Corporate Solutions &amp; CostDEX</h2>
        </SectionHeading>
        <div className="faq-list">
          <details>
            <summary>
              What support do you provide to organizations?<span>+</span>
            </summary>
            <p>
              Corporate Training, Capability Development, Technical Hiring
              Support and professional should-costing services through CostDEX.
            </p>
          </details>
          <details>
            <summary>
              How do I request a corporate proposal?<span>+</span>
            </summary>
            <p>
              Select the relevant Corporate Solutions category in Contact and
              describe the intended scope.
            </p>
          </details>
          <details>
            <summary>
              How can we share confidential drawings for CostDEX?<span>+</span>
            </summary>
            <p>
              First agree an appropriate confidentiality process. Do not upload
              confidential data through the public enquiry form.
            </p>
          </details>
        </div>
      </section>
      <section className="section faq-section">
        <SectionHeading>
          <h2>iCost Ecosystem &amp; membership</h2>
        </SectionHeading>
        <div className="faq-list">
          <details>
            <summary>
              What is the difference between AICE™ and iCost AI?<span>+</span>
            </summary>
            <p>
              AICE™ is a 12-month AI-Enabled Cost Engineering mentorship program
              under Programs. iCost AI is the product should-cost estimation
              tool under iCost Ecosystem.
            </p>
          </details>
          <details>
            <summary>
              What is the difference between iCost AI and iCostGPT?
              <span>+</span>
            </summary>
            <p>
              iCost AI is the interactive product should-cost estimation tool.
              iCostGPT is a separate specialized conversational AI assistant
              initiative.
            </p>
          </details>
          <details>
            <summary>
              What is iCost Knowledge Hub?<span>+</span>
            </summary>
            <p>A collection of technical articles and engineering resources.</p>
          </details>
          <details>
            <summary>
              Does iCost Talent Connect guarantee employment?<span>+</span>
            </summary>
            <p>
              No. It is designed to connect professionals and employers; hiring
              decisions remain with employers.
            </p>
          </details>
          <details>
            <summary>
              How can I access my member account?<span>+</span>
            </summary>
            <p>
              Use Member Login to access your account. Contact the academy for
              member access support.
            </p>
          </details>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Need further information?</h2>
          <p>Contact the academy with your specific requirements.</p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'General Enquiry'}
          >
            Contact us
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
