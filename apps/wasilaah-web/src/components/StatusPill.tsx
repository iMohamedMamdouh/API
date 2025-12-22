import type { OrderStatus } from '../lib/types'

export function StatusPill({ status }: { status: OrderStatus }) {
  if (status === 'done') {
    return (
      <span className="pill pillOk">
        <span>●</span>
        Done
      </span>
    )
  }
  return (
    <span className="pill pillPending">
      <span>●</span>
      Pending
    </span>
  )
}

