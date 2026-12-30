import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
export default function ArticleNegotiation() {
  return (
    <main id="article-negotiation" className="page">
      <Breadcrumb>
        <Link to="/knowledge-hub">iCost Knowledge Hub</Link>
        <span> / </span>
        <span>Moving Beyond Supplier Price</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">Negotiation</span>
          <h1>Moving Beyond Supplier Price</h1>
          <p>
            Prepare more productive supplier discussions using technical
            evidence.
          </p>
        </div>
      </Banner>
      <article className="editorial">
        <h2>Begin with cost transparency</h2>
        <p>
          A quoted price is a commercial proposal, not proof of the underlying
          manufacturing cost. Prepare a structured review by separating
          material, manufacturing processes, tooling, overhead, margin and
          relevant commercial assumptions.
        </p>
        <h2>Build a credible baseline</h2>
        <p>
          Use available engineering inputs, manufacturing knowledge, volume
          assumptions and relevant rates. Identify data gaps and test
          sensitivity before presenting a cost gap.
        </p>
        <h2>Prepare the discussion</h2>
        <p>
          Compare the quoted scope with the modeled scope, understand supplier
          constraints and focus on the largest explainable gaps. Discuss
          manufacturing alternatives and opportunities rather than assuming
          every gap is an achievable saving.
        </p>
        <h2>Use evidence responsibly</h2>
        <p>
          A should-cost model is an informed estimate. Document uncertainty,
          invite clarification and maintain a collaborative negotiation
          approach. The goal is a defensible, commercially realistic outcome.
        </p>
        <div className="section-end">
          <Link to="/knowledge-hub" className="link">
            Back to Knowledge Hub <ArrowIcon />
          </Link>
        </div>
      </article>
    </main>
  )
}
