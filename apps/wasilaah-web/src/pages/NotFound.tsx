import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'

export function NotFound() {
  return (
    <div className="container">
      <TopBar title="Not found" />
      <div className="card">
        Page not found. <Link to="/">Go home</Link>
      </div>
    </div>
  )
}

