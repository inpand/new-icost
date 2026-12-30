import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
export default function ArticleAi() {
  return (
    <main id="article-ai" className="page">
      <Breadcrumb>
        <Link to="/knowledge-hub">iCost Knowledge Hub</Link>
        <span> / </span>
        <span>How AI Is Changing Cost Engineering</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <span className="eyebrow">AI-enabled engineering</span>
          <h1>How AI Is Changing Cost Engineering</h1>
          <p>
            A practical look at responsible AI adoption in engineering work.
          </p>
        </div>
      </Banner>
      <article className="editorial">
        <h2>AI as an engineering enabler</h2>
        <p>
          Artificial intelligence can help organize technical information,
          generate draft calculation approaches, structure documentation and
          suggest questions for engineering review. It does not automatically
          establish reliable manufacturing cost or validate assumptions.
        </p>
        <h2>Start with practical workflows</h2>
        <p>
          Begin with low-risk tasks such as creating calculation checklists,
          organizing a BOM structure, drafting an assumptions register or
          summarizing non-confidential process knowledge.
        </p>
        <h2>Maintain quality and confidentiality</h2>
        <p>
          Check formulas, units, process constraints and source data. Avoid
          sharing proprietary engineering inputs unless the organization has
          approved the tool and its data practices.
        </p>
        <h2>Develop a new competency</h2>
        <p>
          The most useful AI-enabled cost engineer combines manufacturing
          expertise, cost modeling fundamentals, sound engineering judgment and
          the ability to design and verify repeatable AI-assisted workflows.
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
