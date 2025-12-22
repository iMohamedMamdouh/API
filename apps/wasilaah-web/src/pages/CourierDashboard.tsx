import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { formatDateDdMmYyyy } from '../lib/format'
import { listDaySheetsForCourier } from '../lib/data'
import { useAuth } from '../lib/auth'

export function CourierDashboard() {
  const { user } = useAuth()
  const courierId = user?.id ?? ''
  const days = listDaySheetsForCourier(courierId)

  return (
    <div className="container">
      <TopBar title="Wasilaah Dashboard" subtitle="Daily sheet → orders → proof (GPS + camera + ID/signature)" />

      <div className="card">
        <h2 style={{ marginTop: 0 }}>My day sheets</h2>
        {days.length === 0 ? (
          <div className="muted">No assigned days.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Open</th>
              </tr>
            </thead>
            <tbody>
              {days.map((d) => (
                <tr key={d.date}>
                  <td>
                    <code>{formatDateDdMmYyyy(d.date)}</code>
                  </td>
                  <td>
                    <Link to={`/wasilaah/day/${d.date}`}>Open orders</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h2 style={{ marginTop: 0 }}>Next (future)</h2>
        <div className="muted">
          Map for all couriers + live tracking route will be added later (needs backend + location streaming).
        </div>
      </div>
    </div>
  )
}

