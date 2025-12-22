import { Link } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { StatusPill } from '../components/StatusPill'
import { formatDateDdMmYyyy, formatTime } from '../lib/format'
import { listCouriers, listDaySheets, listUsers } from '../lib/data'
import { listOrders } from '../lib/orders'

export function AdminDashboard() {
  const users = listUsers()
  const couriers = listCouriers()
  const days = listDaySheets()
  const orders = listOrders()
  const doneCount = orders.filter((o) => o.status === 'done').length

  return (
    <div className="container">
      <TopBar title="Admin Dashboard" subtitle="All categories: days, couriers, orders" />

      <div className="grid2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Overview</h2>
          <div className="muted">Users: {users.length}</div>
          <div className="muted">Couriers: {couriers.length}</div>
          <div className="muted">
            Orders: {orders.length} (Done: {doneCount})
          </div>
          <div className="muted">Day sheets: {days.length}</div>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Wasilaah setup (demo)</h2>
          <div className="muted">
            Day: <code>11/12/2025</code> → couriers: <code>adel</code>, <code>hany</code>, <code>omar</code>
          </div>
          <div className="muted" style={{ marginTop: 10 }}>
            Courier flow: login as courier → open day sheet → open order → capture GPS + photo + ID or signature → mark
            done.
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h2 style={{ marginTop: 0 }}>Day sheets</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Couriers</th>
              <th>Orders</th>
              <th>Done</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => {
              const dayOrders = orders.filter((o) => o.date === d.date)
              const dayDone = dayOrders.filter((o) => o.status === 'done').length
              const courierNames = d.courierIds
                .map((id) => couriers.find((c) => c.id === id)?.displayName ?? id)
                .join(', ')
              return (
                <tr key={d.date}>
                  <td>
                    <code>{formatDateDdMmYyyy(d.date)}</code>
                  </td>
                  <td>{courierNames}</td>
                  <td>{dayOrders.length}</td>
                  <td>{dayDone}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h2 style={{ marginTop: 0 }}>All orders</h2>
        <div className="muted" style={{ marginBottom: 10 }}>
          In production, Admin would open any order details; in this demo, only couriers have the proof screen.
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Courier</th>
              <th>Status</th>
              <th>Done at</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <code>{o.id}</code>
                </td>
                <td>
                  <code>{formatDateDdMmYyyy(o.date)}</code>
                </td>
                <td>{couriers.find((c) => c.id === o.courierId)?.displayName ?? o.courierId}</td>
                <td>
                  <StatusPill status={o.status} />
                </td>
                <td>{o.doneAt ? formatTime(o.doneAt) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="muted" style={{ marginTop: 10, fontSize: 12 }}>
          Quick links: <Link to="/wasilaah">Go to courier dashboard</Link> (requires courier login)
        </div>
      </div>
    </div>
  )
}

