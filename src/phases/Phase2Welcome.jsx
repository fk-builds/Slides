import React, { useEffect, useState } from 'react'

export default function Phase2Welcome() {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={`phase2 ${entered ? 'entered' : ''}`}>
      {/* Matching ambient background for continuity */}
      <div className="phase2-bg" aria-hidden="true">
        <div className="phase2-bg-gradient" />
        <div className="phase2-bg-vignette" />
        <div className="phase2-bg-grain" />
        <div className="phase2-ambient orb-a" />
        <div className="phase2-ambient orb-b" />
      </div>

      {/* Thin top bar */}
      <header className="phase2-header">
        <div className="p2-brand">ECONOMICS<span> / FIELD NOTES</span></div>
        <div className="p2-phase">Phase 02 — Welcome</div>
      </header>

      <main className="phase2-center">
        <div className="phase2-eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          <span>Unlocked — Your experience begins</span>
          <span className="eyebrow-line" aria-hidden="true" />
        </div>

        <h1 className="phase2-title">
          <span className="line">YOUR EXPERIENCE</span>
          <span className="line gold">BEGINS</span>
        </h1>

        <p className="phase2-subtitle">
          Welcome to the immersive presentation on{' '}
          <em>Low Agricultural Production in Pakistan</em>. This is the Phase 02
          placeholder — the animated welcome and teacher introduction will live here next.
        </p>

        <div className="phase2-divider" aria-hidden="true" />

        <div className="phase2-cards">
          <div className="p2-card">
            <div className="p2-card-kicker">Next — Phase 03</div>
            <div className="p2-card-title">Expandable Cover Profile</div>
            <div className="p2-card-desc">Personal & presentation introduction</div>
          </div>
          <div className="p2-card">
            <div className="p2-card-kicker">Then — Phase 04</div>
            <div className="p2-card-title">Interactive 3D Globe</div>
            <div className="p2-card-desc">Selectable slides with full-screen views</div>
          </div>
        </div>

        <div className="phase2-actions">
          <button
            type="button"
            className="p2-primary"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span>Continue</span>
            <span className="arrow" aria-hidden="true">→</span>
          </button>
          <div className="p2-hint">
            <span className="dot" aria-hidden="true" />
            Phase 02 is ready for full animation & audio integration
          </div>
        </div>
      </main>

      <footer className="phase2-footer">
        <span>Presented by Fawad Khan — Department of Economics</span>
        <span className="sep">•</span>
        <span>Architecture ready for Phases 03 & 04</span>
      </footer>

      {/* Subtle entrance veil */}
      <div className="phase2-veil" aria-hidden="true" />
    </div>
  )
}
