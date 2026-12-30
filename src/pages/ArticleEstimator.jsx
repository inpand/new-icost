import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
export default function ArticleEstimator() {
  return (
    <main id="article-estimator" className="page">
      <Breadcrumb>
        <Link to="/knowledge-hub">iCost Knowledge Hub</Link>
        <span> / </span>
        <span>Cost Engineer vs. Cost Estimator</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">Cost engineering</span>
          <h1>Cost Engineer vs. Cost Estimator</h1>
          <p>
            What distinguishes estimation from cost engineering in industrial
            practice?
          </p>
        </div>
      </Banner>
      <article className="editorial">
        <h2>Different questions</h2>
        <p>
          A cost estimator typically focuses on predicting the cost of a defined
          product or project. A cost engineer goes further into the underlying
          design, material, process and manufacturing assumptions that create
          the cost. In practice, the roles overlap and may vary by company.
        </p>
        <h2>A manufacturing example</h2>
        <p>
          For a machined component, an estimate may use known manufacturing
          inputs and a price basis. A cost engineering review additionally asks
          whether the chosen material stock, machine, routing, fixture, tool
          life and feature tolerances are appropriate.
        </p>
        <h2>What changes in the deliverable?</h2>
        <p>
          Rather than returning only a cost value, a cost engineer documents
          assumptions, separates cost elements, highlights major drivers and
          considers alternate approaches. This creates a baseline that can be
          discussed with designers, manufacturing engineers, sourcing
          professionals and suppliers.
        </p>
        <h2>The practical takeaway</h2>
        <p>
          Develop both estimation accuracy and engineering judgment. Understand
          the drawing, build a transparent model and communicate the reasons
          behind the result.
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
