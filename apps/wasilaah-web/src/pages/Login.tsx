import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { useAuth } from '../lib/auth'

export function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const hint = useMemo(
    () => [
      'admin / admin (Admin dashboard)',
      'adel / 1234 (Wasilaah courier)',
      'hany / 1234 (Wasilaah courier)',
      'omar / 1234 (Wasilaah courier)',
    ],
    [],
  )

  useEffect(() => {
    if (user) navigate('/')
  }, [navigate, user])

  return (
    <div className="container">
      <TopBar title="Wasilaah" subtitle="Admin + Courier dashboard (demo)" />
      <div className="grid2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Login</h2>
          <div className="field">
            <label>Username</label>
            <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error ? (
            <div style={{ marginTop: 10, color: 'rgba(239,68,68,0.95)', fontWeight: 600 }}>
              {error}
            </div>
          ) : null}
          <div className="row" style={{ marginTop: 14, justifyContent: 'flex-end' }}>
            <button
              className="btn btnPrimary"
              onClick={() => {
                setError(null)
                const res = login(username.trim(), password)
                if (!res.ok) {
                  setError(res.error)
                  return
                }
                navigate('/')
              }}
            >
              Sign in
            </button>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Demo accounts</h2>
          <div className="muted">
            This is a prototype: data is stored in <code>LocalStorage</code>.
          </div>
          <ul style={{ marginTop: 10 }}>
            {hint.map((h) => (
              <li key={h}>
                <code>{h}</code>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

