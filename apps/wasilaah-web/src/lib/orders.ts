import { StorageKeys } from './seed'
import { readJson, writeJson } from './storage'
import type { Order, OrderProof } from './types'

export function listOrders(): Order[] {
  return readJson<Order[]>(StorageKeys.orders, [])
}

export function listOrdersByDate(date: string): Order[] {
  return listOrders().filter((o) => o.date === date)
}

export function listOrdersForCourierByDate(courierId: string, date: string): Order[] {
  return listOrders().filter((o) => o.courierId === courierId && o.date === date)
}

export function getOrder(orderId: string): Order | null {
  return listOrders().find((o) => o.id === orderId) ?? null
}

export function markOrderDone(orderId: string, proof: OrderProof): Order | null {
  const orders = listOrders()
  const idx = orders.findIndex((o) => o.id === orderId)
  if (idx === -1) return null

  const updated: Order = {
    ...orders[idx],
    status: 'done',
    doneAt: Date.now(),
    proof,
  }
  orders[idx] = updated
  writeJson(StorageKeys.orders, orders)
  return updated
}

export function updateOrderProof(orderId: string, patch: Partial<OrderProof>): Order | null {
  const orders = listOrders()
  const idx = orders.findIndex((o) => o.id === orderId)
  if (idx === -1) return null

  const current = orders[idx]
  const proof = { ...(current.proof ?? {}), ...patch }
  const updated: Order = { ...current, proof }
  orders[idx] = updated
  writeJson(StorageKeys.orders, orders)
  return updated
}

