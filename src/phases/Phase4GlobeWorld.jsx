import React, { useEffect, useState } from 'react'

export default function Phase4GlobeWorld() {
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className={`phase4 ${entered ? 'entered' : ''}`}>
      <div className="phase4-center">
        <div className="phase4-eyebrow">
          <span className="eyebrow-line" />
          <span>Phase 04</span>
          <span className="eyebrow-line" />
        </div>
        <h1 className="phase4-title">
          <span>THE PRESENTATION</span>
          <span className="gold">WORLD</span>
        </h1>
        <p className="phase4-sub">Interactive Globe — Coming Next</p>
        <div className="phase4-divider" aria-hidden="true" />
        <p className="phase4-meta">Selectable slides with expandable full-screen views will live here.</p>
      </div>
    </div>
  )
}
