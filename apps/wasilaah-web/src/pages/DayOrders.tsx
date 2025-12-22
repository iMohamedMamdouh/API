import { Link, useParams } from 'react-router-dom'
import { TopBar } from '../components/TopBar'
import { StatusPill } from '../components/StatusPill'
import { formatDateDdMmYyyy } from '../lib/format'
import { listOrdersForCourierByDate } from '../lib/orders'
import { useAuth } from '../lib/auth'

export function DayOrders() {
  const { date } = useParams()
  const { user } = useAuth()
  const courierId = user?.id ?? ''
  const isoDate = date ?? ''

  const orders = isoDate ? listOrdersForCourierByDate(courierId, isoDate) : []
  const done = orders.filter((o) => o.status === 'done').length

  return (
    <div className="container">
      <TopBar title="Orders sheet" subtitle={isoDate ? `Date: ${formatDateDdMmYyyy(isoDate)}` : undefined} />

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <strong>Orders</strong>
            <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
              Done: {done}/{orders.length}
            </div>
          </div>
          <Link to="/wasilaah">Back to dashboard</Link>
        </div>

        {orders.length === 0 ? (
          <div className="muted" style={{ marginTop: 10 }}>
            No orders for this day.
          </div>
        ) : (
          <table className="table" style={{ marginTop: 8 }}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Client</th>
                <th>Address</th>
                <th>Status</th>
                <th>Open</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <code>{o.id}</code>
                  </td>
                  <td>{o.customerName}</td>
                  <td>{o.address}</td>
                  <td>
                    <StatusPill status={o.status} />
                  </td>
                  <td>
                    <Link to={`/wasilaah/order/${o.id}`}>Open</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

