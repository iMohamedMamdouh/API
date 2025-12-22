import { StorageKeys } from './seed'
import { readJson } from './storage'
import type { DaySheet, User } from './types'

export function listUsers(): User[] {
  return readJson<User[]>(StorageKeys.users, [])
}

export function listCouriers(): User[] {
  return listUsers().filter((u) => u.role === 'courier')
}

export function getUser(userId: string): User | null {
  return listUsers().find((u) => u.id === userId) ?? null
}

export function listDaySheets(): DaySheet[] {
  return readJson<DaySheet[]>(StorageKeys.days, [])
}

export function listDaySheetsForCourier(courierId: string): DaySheet[] {
  return listDaySheets().filter((d) => d.courierIds.includes(courierId))
}

