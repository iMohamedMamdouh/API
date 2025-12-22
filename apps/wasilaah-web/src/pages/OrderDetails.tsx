/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { GeoCapture } from '../components/GeoCapture'
import { ImageCapture } from '../components/ImageCapture'
import { SignaturePad } from '../components/SignaturePad'
import { StatusPill } from '../components/StatusPill'
import { TopBar } from '../components/TopBar'
import { useAuth } from '../lib/auth'
import { formatDateDdMmYyyy, formatTime } from '../lib/format'
import { getOrder, markOrderDone, updateOrderProof } from '../lib/orders'
import type { Order, OrderProof } from '../lib/types'

export function OrderDetails() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [order, setOrder] = useState<Order | null>(() => (orderId ? getOrder(orderId) : null))
  const [proof, setProof] = useState<OrderProof>(() => order?.proof ?? {})

  useEffect(() => {
    if (!orderId) return
    const o = getOrder(orderId)
    setOrder(o)
    setProof(o?.proof ?? {})
  }, [orderId])

  const canAccess = useMemo(() => {
    if (!order || !user) return false
    return user.role === 'courier' && order.courierId === user.id
  }, [order, user])

  const completionChecklist = useMemo(() => {
    const hasLocation = Boolean(proof.location)
    const hasDeliveryPhoto = Boolean(proof.deliveryPhotoDataUrl)
    const hasIdOrSignature = Boolean(proof.idPhotoDataUrl || proof.signatureDataUrl)
    return { hasLocation, hasDeliveryPhoto, hasIdOrSignature, canComplete: hasLocation && hasDeliveryPhoto && hasIdOrSignature }
  }, [proof])

  if (!orderId) {
    return (
      <div className="container">
        <TopBar title="Order" />
        <div className="card">Missing order id.</div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container">
        <TopBar title="Order" />
        <div className="card">Order not found.</div>
      </div>
    )
  }

  if (!canAccess) {
    return (
      <div className="container">
        <TopBar title="Order" />
        <div className="card">
          You can only open your assigned orders. <Link to="/wasilaah">Back</Link>
        </div>
      </div>
    )
  }

  const dateLabel = formatDateDdMmYyyy(order.date)

  return (
    <div className="container">
      <TopBar title={`Order ${order.id}`} subtitle={`Day: ${dateLabel}`} />

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="row" style={{ gap: 12 }}>
              <strong>{order.customerName}</strong>
              <StatusPill status={order.status} />
            </div>
            <div className="muted" style={{ marginTop: 6 }}>
              Address: {order.address}
              {order.notes ? (
                <>
                  <br />
                  Notes: {order.notes}
                </>
              ) : null}
            </div>
            {order.doneAt ? (
              <div className="muted" style={{ marginTop: 8, fontSize: 12 }}>
                Done at: {formatTime(order.doneAt)}
              </div>
            ) : null}
          </div>
          <div style={{ textAlign: 'right' }}>
            <Link to={`/wasilaah/day/${order.date}`}>Back to day</Link>
          </div>
        </div>
      </div>

      <div className="grid2" style={{ marginTop: 12 }}>
        <GeoCapture
          value={proof.location}
          onChange={(geo) => {
            setProof((p) => ({ ...p, location: geo }))
            updateOrderProof(order.id, { location: geo })
          }}
        />
        <ImageCapture
          title="Delivery photo (camera)"
          value={proof.deliveryPhotoDataUrl}
          onChange={(dataUrl) => {
            setProof((p) => ({ ...p, deliveryPhotoDataUrl: dataUrl }))
            updateOrderProof(order.id, { deliveryPhotoDataUrl: dataUrl })
          }}
          capture="environment"
        />
      </div>

      <div className="grid2" style={{ marginTop: 12 }}>
        <ImageCapture
          title="Client ID photo (optional)"
          value={proof.idPhotoDataUrl}
          onChange={(dataUrl) => {
            setProof((p) => ({ ...p, idPhotoDataUrl: dataUrl }))
            updateOrderProof(order.id, { idPhotoDataUrl: dataUrl })
          }}
          capture="user"
        />
        <SignaturePad
          value={proof.signatureDataUrl}
          onChange={(dataUrl) => {
            setProof((p) => ({ ...p, signatureDataUrl: dataUrl }))
            updateOrderProof(order.id, { signatureDataUrl: dataUrl })
          }}
        />
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <strong>Completion rules</strong>
        <div className="muted" style={{ marginTop: 8 }}>
          Required: GPS location + delivery photo + (ID photo OR signature)
        </div>

        <ul style={{ marginTop: 10 }}>
          <li>
            GPS location: <strong>{completionChecklist.hasLocation ? 'OK' : 'Missing'}</strong>
          </li>
          <li>
            Delivery photo: <strong>{completionChecklist.hasDeliveryPhoto ? 'OK' : 'Missing'}</strong>
          </li>
          <li>
            ID photo or signature: <strong>{completionChecklist.hasIdOrSignature ? 'OK' : 'Missing'}</strong>
          </li>
        </ul>

        <div className="row" style={{ marginTop: 10, justifyContent: 'flex-end' }}>
          <button
            className="btn btnPrimary"
            disabled={order.status === 'done' || !completionChecklist.canComplete}
            onClick={() => {
              const updated = markOrderDone(order.id, proof)
              if (!updated) return
              setOrder(updated)
              navigate(`/wasilaah/day/${order.date}`)
            }}
          >
            Mark order as Done
          </button>
        </div>
      </div>
    </div>
  )
}

