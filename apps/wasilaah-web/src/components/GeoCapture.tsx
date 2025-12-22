import type { GeoProof } from '../lib/types'

export function GeoCapture({
  value,
  onChange,
}: {
  value?: GeoProof
  onChange: (geo: GeoProof) => void
}) {
  async function capture() {
    if (!('geolocation' in navigator)) {
      alert('Geolocation is not supported on this device/browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          timestamp: pos.timestamp || Date.now(),
        })
      },
      (err) => {
        alert(err.message || 'Failed to get location')
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    )
  }

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>Order location (GPS)</strong>
        <button className="btn btnPrimary" onClick={() => void capture()} type="button">
          Capture location
        </button>
      </div>
      {value ? (
        <div style={{ marginTop: 10 }}>
          <div className="muted" style={{ fontSize: 12 }}>
            lat: <code>{value.lat.toFixed(6)}</code> — lng: <code>{value.lng.toFixed(6)}</code>
            {typeof value.accuracy === 'number' ? (
              <>
                {' '}
                — accuracy: <code>{Math.round(value.accuracy)}m</code>
              </>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="muted" style={{ marginTop: 10, fontSize: 12 }}>
          No location captured yet.
        </div>
      )}
    </div>
  )
}
