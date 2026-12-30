import { ArrowIcon } from '../components/Icons'
import { Link } from 'react-router-dom'
export default function ActionLink({ to, variant, category, children }) {
  return (
    <Link
      to={to}
      className={variant}
      state={category ? { category } : undefined}
    >
      {children} <ArrowIcon />
    </Link>
  )
}
