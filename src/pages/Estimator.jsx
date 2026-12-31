import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import { ArrowIcon } from '../components/Icons'

export default function Estimator() {
  return (
    <main className="page tool-page">
      <Breadcrumb>
        <Link to="/ecosystem">iCost Ecosystem</Link>
        <span>/</span>
        <span aria-current="page">iCost AI</span>
      </Breadcrumb>
      <section className="tool-intro">
        <div>
          <span className="eyebrow">
            <span className="brand-initial">i</span>Cost AI &middot; Cost Estimation Tool
          </span>
          <h1>Build a product should-cost estimate.</h1>
          <p>
            Choose a manufacturing route, define material and geometry, enter
            process and commercial inputs, and review a live cost breakdown.
            Includes the CAD and sheet metal workbench.
          </p>
        </div>
        <div className="tool-actions">
          <a className="secondary" href="/estimator.html" target="_blank" rel="noopener">
            Open in new tab <ArrowIcon />
          </a>
        </div>
      </section>
      <div className="tool-shell">
        <iframe id="icost-tool-frame" title="iCost AI estimator" src="/estimator.html" />
      </div>
    </main>
  )
}
