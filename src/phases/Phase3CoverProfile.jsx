import React, { useEffect, useState } from 'react'

export default function Phase3CoverProfile() {
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={`phase3 ${entered ? 'entered' : ''}`}>
      <div className="phase3-bg" aria-hidden="true">
        <div className="phase3-gradient" />
        <div className="phase3-vignette" />
        <div className="phase3-grain" />
        <div className="phase3-orb orb-1" />
        <div className="phase3-orb orb-2" />
      </div>

      <header className="phase3-header">
        <div className="p3-brand">COVER<span> / PROFILE</span></div>
        <div className="p3-phase">Phase 03 — Coming Next</div>
      </header>

      <main className="phase3-center">
        <div className="phase3-eyebrow">
          <span className="eyebrow-line" />
          <span>Next chapter</span>
          <span className="eyebrow-line" />
        </div>
        <h1 className="phase3-title">
          <span className="line">YOUR PRESENTATION</span>
          <span className="line gold">Cover Profile — Coming Next</span>
        </h1>
        <p className="phase3-sub">
          This is the Phase 03 placeholder for the expandable cover profile. The personal and presentation introduction will live here.
        </p>
        <div className="phase3-divider" aria-hidden="true" />
        <div className="phase3-meta">
          <span>Architecture ready for Phase 04 — Interactive 3D Globe</span>
        </div>
      </main>

      <footer className="phase3-footer">
        <span>Fawad Khan — Economics</span>
        <span className="sep">•</span>
        <span>No ending page — Four phases only</span>
      </footer>
      <div className="phase3-veil" aria-hidden="true" />
    </div>
  )
}
