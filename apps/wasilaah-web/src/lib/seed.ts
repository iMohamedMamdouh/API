import type { DaySheet, Order, User } from './types'
import { readJson, writeJson } from './storage'

const KEY_USERS = 'wasilaah.users'
const KEY_DAYS = 'wasilaah.days'
const KEY_ORDERS = 'wasilaah.orders'
const KEY_SEEDED = 'wasilaah.seeded.v1'

export function seedIfEmpty() {
  const seeded = readJson<boolean>(KEY_SEEDED, false)
  if (seeded) return

  const users: User[] = [
    {
      id: 'u_admin',
      username: 'admin',
      password: 'admin',
      role: 'admin',
      displayName: 'Admin',
    },
    {
      id: 'u_adel',
      username: 'adel',
      password: '1234',
      role: 'courier',
      displayName: 'Adel',
    },
    {
      id: 'u_hany',
      username: 'hany',
      password: '1234',
      role: 'courier',
      displayName: 'Hany',
    },
    {
      id: 'u_omar',
      username: 'omar',
      password: '1234',
      role: 'courier',
      displayName: 'Omar',
    },
  ]

  // Interpreting "11/12/2025" as 11 December 2025 (common in Arabic locales)
  const date = '2025-12-11'
  const days: DaySheet[] = [
    { date, courierIds: ['u_adel', 'u_hany', 'u_omar'] },
  ]

  const orders: Order[] = [
    {
      id: 'o_1001',
      date,
      courierId: 'u_adel',
      customerName: 'Client A',
      address: 'Nasr City, Cairo',
      notes: 'Cash on delivery',
      status: 'pending',
    },
    {
      id: 'o_1002',
      date,
      courierId: 'u_adel',
      customerName: 'Client B',
      address: 'Heliopolis, Cairo',
      status: 'pending',
    },
    {
      id: 'o_2001',
      date,
      courierId: 'u_hany',
      customerName: 'Client C',
      address: 'Dokki, Giza',
      status: 'pending',
    },
    {
      id: 'o_3001',
      date,
      courierId: 'u_omar',
      customerName: 'Client D',
      address: 'Maadi, Cairo',
      status: 'pending',
    },
  ]

  writeJson(KEY_USERS, users)
  writeJson(KEY_DAYS, days)
  writeJson(KEY_ORDERS, orders)
  writeJson(KEY_SEEDED, true)
}

export const StorageKeys = {
  users: KEY_USERS,
  days: KEY_DAYS,
  orders: KEY_ORDERS,
  seeded: KEY_SEEDED,
} as const

