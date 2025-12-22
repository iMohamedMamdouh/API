export type Role = 'admin' | 'courier'

export type User = {
  id: string
  username: string
  password: string // demo only (do NOT do this in production)
  role: Role
  displayName: string
}

export type GeoProof = {
  lat: number
  lng: number
  accuracy?: number
  timestamp: number
}

export type OrderProof = {
  location?: GeoProof
  deliveryPhotoDataUrl?: string
  idPhotoDataUrl?: string
  signatureDataUrl?: string
}

export type OrderStatus = 'pending' | 'done'

export type Order = {
  id: string
  date: string // ISO date: YYYY-MM-DD
  courierId: string
  customerName: string
  address: string
  notes?: string
  status: OrderStatus
  doneAt?: number
  proof?: OrderProof
}

export type DaySheet = {
  date: string // ISO date
  courierIds: string[]
}

