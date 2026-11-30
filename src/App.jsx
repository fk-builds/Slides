import React, { useState, useCallback } from 'react'
import LongPress from './components/LongPress'
import Phase2Welcome from './phases/Phase2Welcome'

export default function App() {
  const [phase, setPhase] = useState('lock') // lock | exiting | welcome
  const [showWelcome, setShowWelcome] = useState(false)

  const handleUnlock = useCallback(() => {
    setPhase('exiting')
    // cinematic veil then reveal Phase 2
    setTimeout(() => setShowWelcome(true), 520)
    setTimeout(() => setPhase('welcome'), 900)
  }, [])

  return (
    <div className="app-root">
      {/* Phase 1 — Hold to Unlock with motion ring */}
      <div className={`phase-layer lock-layer ${phase === 'exiting' ? 'exiting' : ''} ${phase === 'welcome' ? 'hidden' : ''}`}>
        <div className="phase1-page">
          {/* Ambient cinematic background */}
          <div className="p1-bg" aria-hidden="true">
            <div className="p1-gradient" />
            <div className="p1-vignette" />
            <div className="p1-grain" />
            <div className="p1-gold-wash" />
            <div className="p1-orb orb-1" />
            <div className="p1-orb orb-2" />
          </div>

          {/* Header */}
          <header className="p1-header">
            <div className="p1-brand">
              <span className="brand-dot" />
              <span className="brand-text">IMMERSIVE • PRESENTATION</span>
            </div>
            <div className="p1-meta">
              <span>Phase 01</span>
              <span className="sep">—</span>
              <span>Hold to Unlock</span>
            </div>
          </header>

          {/* Center */}
          <main className="p1-center">
            <div className="p1-card">
              <LongPress onUnlock={handleUnlock} />
              <div className="p1-hint">
                <span className="hint-line" />
                <span>Press and hold to begin your experience</span>
                <span className="hint-line" />
              </div>
              <div className="p1-status">
                <span className="status-dot" />
                <span>Secure • Interactive • Cinematic</span>
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="p1-footer">
            <div className="foot-left">
              <span className="kicker">Cinematic Experience</span>
              <span className="title">Low Agricultural Production in Pakistan</span>
            </div>
            <div className="foot-right">
              <span className="kicker">Hold • Unlock • Enter</span>
              <span className="dots" aria-hidden="true"><i /><i /><i className="active" /></span>
            </div>
          </footer>

          {/* Exit veil */}
          <div className={`p1-veil ${phase === 'exiting' || phase === 'welcome' ? 'active' : ''}`} aria-hidden="true" />
        </div>
      </div>

      {/* Phase 2 */}
      {showWelcome && (
        <div className={`phase-layer welcome-layer ${phase === 'welcome' ? 'entered' : ''}`}>
          <Phase2Welcome />
        </div>
      )}
    </div>
  )
}
