import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
export default function ArticleCard({ article }) {
  return (
    <Link to={article.to} className="article-tile searchable">
      <span className="meta">{article.topic}</span>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <span className="link">
        Read article <ArrowIcon />
      </span>
    </Link>
  )
}
