import { useId, useState } from 'react'

type Props = {
  title: string
  value?: string
  onChange: (dataUrl: string) => void
  capture?: 'environment' | 'user'
}

export function ImageCapture({ title, value, onChange, capture = 'environment' }: Props) {
  const inputId = useId()
  const [busy, setBusy] = useState(false)

  async function onFile(file: File | null) {
    if (!file) return
    setBusy(true)
    try {
      const dataUrl = await readAsDataUrl(file)
      onChange(dataUrl)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{title}</strong>
        <label className="btn btnPrimary" htmlFor={inputId} style={{ opacity: busy ? 0.7 : 1 }}>
          {busy ? 'Loading…' : 'Capture / Upload'}
        </label>
      </div>
      <input
        id={inputId}
        style={{ display: 'none' }}
        type="file"
        accept="image/*"
        capture={capture}
        onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
      />
      {value ? (
        <div style={{ marginTop: 10 }}>
          <img className="previewImg" src={value} alt={`${title} preview`} />
        </div>
      ) : (
        <div className="muted" style={{ marginTop: 10, fontSize: 12 }}>
          No image captured yet.
        </div>
      )}
    </div>
  )
}

function readAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

