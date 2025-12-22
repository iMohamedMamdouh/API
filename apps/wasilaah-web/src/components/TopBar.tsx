import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'

export function TopBar({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="topbar">
      <div className="brand">
        <div className="brandTitle">{title}</div>
        {subtitle ? <div className="brandSubtitle">{subtitle}</div> : null}
      </div>
      <div className="row">
        {user ? <span className="muted">Signed in as: {user.displayName}</span> : null}
        {user ? (
          <button
            className="btn btnDanger"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            Logout
          </button>
        ) : null}
      </div>
    </div>
  )
}

