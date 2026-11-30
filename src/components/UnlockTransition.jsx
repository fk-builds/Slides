import React, { useEffect, useState } from 'react'

/**
 * UnlockTransition
 * Wraps LockScreen and Phase2 with a cinematic cross-fade.
 * Handles timing so the veil and blur feel intentional.
 */
export default function UnlockTransition({ isUnlocked, lockScreen, phase2 }) {
  const [showPhase2, setShowPhase2] = useState(false)
  const [phase, setPhase] = useState('locked') // locked | exiting | entered

  useEffect(() => {
    if (isUnlocked) {
      setPhase('exiting')
      const t1 = setTimeout(() => setShowPhase2(true), 620)
      const t2 = setTimeout(() => setPhase('entered'), 950)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
      }
    }
  }, [isUnlocked])

  return (
    <div className="transition-root">
      <div
        className={`transition-layer lock-layer ${phase === 'exiting' ? 'exiting' : ''} ${
          phase === 'entered' ? 'entered' : ''
        }`}
        aria-hidden={phase === 'entered' ? 'true' : undefined}
      >
        {lockScreen}
      </div>

      {showPhase2 && (
        <div className={`transition-layer phase2-layer ${phase === 'entered' ? 'entered' : ''}`}>
          {phase2}
        </div>
      )}
    </div>
  )
}
