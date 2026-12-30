import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ArticleCard from '../components/ArticleCard'
import ActionLink from '../components/ActionLink'
import { articles } from '../data/articles'
import { useState } from 'react'
export default function KnowledgeHub() {
  const [query, setQuery] = useState('')
  const matches = articles.filter(({ title, topic, summary }) =>
    [topic, title, summary, 'Read article']
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  return (
    <main id="hub" className="page">
      <Breadcrumb>
        <Link to="/ecosystem">iCost Ecosystem</Link>
        <span> / </span>
        <span>iCost Knowledge Hub</span>
      </Breadcrumb>
      <Banner>
        <div className="page-intro">
          <h1>Engineering knowledge, designed for practice.</h1>
          <p>
            Technical articles and a growing collection of engineering resources
            for professional learning.
          </p>
        </div>
      </Banner>
      <section className="section ">
        <SectionHeading>
          <h2>Technical articles</h2>
          <p>Explore perspectives on practical cost engineering.</p>
        </SectionHeading>
        <div className="search-box">
          <label htmlFor="article-search">Search articles</label>
          <input
            id="article-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="Search by topic or title…"
          />
        </div>
        <div className="article-list">
          {matches.map((article) => (
            <ArticleCard key={article.to} article={article} />
          ))}
        </div>
        <p id="article-empty" hidden={matches.length > 0}>
          No matching articles.
        </p>
      </section>
      <section className="section ">
        <SectionHeading>
          <h2>Engineering resource library</h2>
          <p>Resource collections will expand as materials are approved.</p>
        </SectionHeading>
        <div className="line-list">
          <article>
            <h3>Technical playbooks and guides</h3>
            <p>
              Engineering methodologies, manufacturing topics and practical
              references.
            </p>
          </article>
          <article>
            <h3>Templates and checklists</h3>
            <p>
              Structured resource collections to support consistent engineering
              work.
            </p>
          </article>
          <article>
            <h3>Cost engineering tools</h3>
            <p>
              Reference and calculation tools as they are developed and
              validated.
            </p>
          </article>
          <article>
            <h3>Case studies and assessments</h3>
            <p>Applied knowledge and competency practice resources.</p>
          </article>
        </div>
      </section>
      <section className="action-band">
        <div>
          <h2>Continue your professional learning.</h2>
          <p>
            Find a program, explore certification pathways or ask about resource
            access.
          </p>
        </div>
        <div className="actions">
          <ActionLink
            to="/contact"
            variant="light"
            category={'Ecosystem Enquiry'}
          >
            Contact the academy
          </ActionLink>
        </div>
      </section>
    </main>
  )
}
