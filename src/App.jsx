import React, { useState, useCallback, useRef } from 'react'
import LongPress from './components/LongPress'
import Phase2Welcome from './phases/Phase2Welcome'
import Phase3CoverProfile from './phases/Phase3CoverProfile'
import Phase4GlobeWorld from './phases/Phase4GlobeWorld'

export default function App() {
  const [currentPhase, setCurrentPhase] = useState(1) // 1 lock, 2 welcome, 3 cover, 4 globe
  const [exiting, setExiting] = useState(false)
  const hasNavigatedRef = useRef(false)

  const goToPhase = useCallback((n) => {
    if (n === 3 && hasNavigatedRef.current) return
    if (n === 3) hasNavigatedRef.current = true
    setExiting(true)
    setTimeout(() => {
      setCurrentPhase(n)
      setExiting(false)
      if (n === 3) hasNavigatedRef.current = false
    }, 520)
  }, [])

  const handleUnlock = useCallback(() => {
    setExiting(true)
    setTimeout(() => {
      setCurrentPhase(2)
      setExiting(false)
    }, 520)
  }, [])

  const handleWelcomeAdvance = useCallback(() => {
    goToPhase(3)
  }, [goToPhase])

  const handleCoverAdvance = useCallback(() => {
    goToPhase(4)
  }, [goToPhase])

  return (
    <div className="app-root">
      {/* Phase 1 — Minimal white page with only Hold to Unlock — PRESERVED */}
      <div className={`phase-layer lock-layer ${currentPhase !== 1 ? 'hidden' : ''} ${exiting && currentPhase === 1 ? 'exiting' : ''}`}>
        <div className="phase1-page">
          <main className="p1-center">
            <LongPress onUnlock={handleUnlock} />
          </main>
          <div className={`p1-veil ${exiting && currentPhase === 1 ? 'active' : ''}`} aria-hidden="true" />
        </div>
      </div>

      {/* Phase 2 — Teacher Welcome (white simple, manual only) — PRESERVED */}
      {currentPhase === 2 && (
        <div className={`phase-layer welcome-layer entered ${exiting ? 'exiting' : ''}`}>
          <Phase2Welcome active={currentPhase === 2} onAdvance={handleWelcomeAdvance} />
        </div>
      )}

      {/* Phase 3 — Expandable Cover Profile — NEW */}
      {currentPhase === 3 && (
        <div className={`phase-layer cover-layer entered ${exiting ? 'exiting' : ''}`}>
          <Phase3CoverProfile active={currentPhase === 3} onAdvance={handleCoverAdvance} />
        </div>
      )}

      {/* Phase 4 — Globe Placeholder — NEW */}
      {currentPhase === 4 && (
        <div className={`phase-layer globe-layer entered`}>
          <Phase4GlobeWorld />
        </div>
      )}
    </div>
  )
}
