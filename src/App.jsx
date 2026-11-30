import React, { useState, useCallback } from 'react'
import LongPress from './components/LongPress'
import Phase2Welcome from './phases/Phase2Welcome'

export default function App() {
  const [phase, setPhase] = useState('lock') // lock | exiting | welcome
  const [showWelcome, setShowWelcome] = useState(false)

  const handleUnlock = useCallback(() => {
    setPhase('exiting')
    setTimeout(() => setShowWelcome(true), 520)
    setTimeout(() => setPhase('welcome'), 900)
  }, [])

  return (
    <div className="app-root">
      {/* Phase 1 — Minimal white page with only Hold to Unlock */}
      <div className={`phase-layer lock-layer ${phase === 'exiting' ? 'exiting' : ''} ${phase === 'welcome' ? 'hidden' : ''}`}>
        <div className="phase1-page">
          <main className="p1-center">
            <LongPress onUnlock={handleUnlock} />
          </main>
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
