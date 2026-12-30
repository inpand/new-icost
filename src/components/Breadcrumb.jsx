import { Link } from 'react-router-dom'
export default function Breadcrumb({ children }) {
  return (
    <div className="breadcrumb">
      <Link to="/">Home</Link>
      <span> / </span>
      {children}
    </div>
  )
}
