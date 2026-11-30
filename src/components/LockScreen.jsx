import React, { useState, useEffect, useRef } from 'react'
import LockControl from './LockControl'
import useHoldToUnlock from '../hooks/useHoldToUnlock'

export default function LockScreen({ onUnlock }) {
  const [statusText, setStatusText] = useState('HOLD TO UNLOCK')
  const [subText, setSubText] = useState('Press and hold to begin your experience.')
  const [showCompletion, setShowCompletion] = useState(false)
  const hasUnlockedRef = useRef(false)
  const transitionTimeoutRef = useRef(null)

  const handleComplete = () => {
    if (hasUnlockedRef.current) return
    hasUnlockedRef.current = true

    setStatusText('UNLOCKED')
    setSubText('Welcome — preparing your experience…')
    setShowCompletion(true)

    // Cinematic pause before transition
    transitionTimeoutRef.current = setTimeout(() => {
      onUnlock?.()
    }, 900)
  }

  const { progress, percentage, isHolding, isUnlocked, handlers } = useHoldToUnlock({
    duration: 2700,
    onComplete: handleComplete,
  })

  // Update textual feedback reactively
  useEffect(() => {
    if (isUnlocked) {
      setStatusText('UNLOCKED')
      setSubText('Experience unlocked — welcome.')
      return
    }
    if (isHolding) {
      if (percentage < 28) {
        setStatusText('HOLDING…')
        setSubText('Keep holding — don’t let go.')
      } else if (percentage < 62) {
        setStatusText('ALMOST THERE…')
        setSubText('You’re halfway — stay with it.')
      } else if (percentage < 92) {
        setStatusText('KEEP HOLDING')
        setSubText('Just a moment more…')
      } else {
        setStatusText('RELEASE TO ENTER')
        setSubText('Almost unlocked — keep holding.')
      }
    } else {
      // idle or draining
      if (progress > 0.02 && !isUnlocked) {
        // draining state handled via progress but show resetting hint briefly
        // keep subText as hold prompt; status will be reset after drain finishes
        // We detect draining via progress decreasing while not holding
      }
      // Only reset to idle when progress near zero to avoid flicker during drain
      if (progress < 0.02) {
        setStatusText('HOLD TO UNLOCK')
        setSubText('Press and hold to begin your experience.')
      }
    }
  }, [isHolding, isUnlocked, percentage, progress])

  // Cleanup timeout
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current)
    }
  }, [])

  // Prevent scroll/touchmove on lock screen during hold
  useEffect(() => {
    const prevent = (e) => {
      if (isHolding) e.preventDefault()
    }
    document.addEventListener('touchmove', prevent, { passive: false })
    document.addEventListener('wheel', prevent, { passive: false })
    return () => {
      document.removeEventListener('touchmove', prevent)
      document.removeEventListener('wheel', prevent)
    }
  }, [isHolding])

  return (
    <div className={`lock-screen ${isUnlocked ? 'is-exiting' : ''} ${isHolding ? 'is-holding' : ''}`}>
      {/* Ambient background layers */}
      <div className="lock-bg" aria-hidden="true">
        <div className="lock-bg-gradient" />
        <div className="lock-bg-vignette" />
        <div className="lock-bg-grain" />
        <div className="lock-bg-gold-wash" />
        {/* Subtle floating orbs */}
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
      </div>

      {/* Top subtle branding */}
      <header className="lock-header">
        <div className="lock-brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">IMMERSIVE • PRESENTATION</span>
        </div>
        <div className="lock-header-meta">
          <span>Phase 01</span>
          <span className="meta-sep">—</span>
          <span>Hold to Unlock</span>
        </div>
      </header>

      {/* Center stage */}
      <main className="lock-center">
        <div className="lock-control-stage">
          <LockControl
            progress={progress}
            percentage={percentage}
            isHolding={isHolding}
            isUnlocked={isUnlocked}
            handlers={handlers}
          />

          {/* Completion burst */}
          <div className={`unlock-burst ${showCompletion ? 'visible' : ''}`} aria-hidden="true">
            <div className="burst-ring" />
            <div className="burst-ring delay" />
            <div className="burst-core" />
          </div>
        </div>

        {/* Texts */}
        <div className="lock-texts">
          <h1 className={`lock-title ${isUnlocked ? 'unlocked' : ''} ${isHolding ? 'holding' : ''}`}>
            {statusText}
          </h1>

          <p className={`lock-subtitle ${isHolding ? 'holding' : ''} ${isUnlocked ? 'unlocked' : ''}`}>
            {subText}
          </p>

          {/* Status progress indicator */}
          <div className="lock-status-row">
            <div className="status-line" aria-hidden="true">
              <div
                className="status-line-fill"
                style={{
                  width: `${percentage}%`,
                  opacity: isUnlocked ? 1 : isHolding ? 1 : 0.48,
                }}
              />
            </div>
            <span className={`status-percent ${isHolding || isUnlocked ? 'visible' : ''}`}>
              {String(percentage).padStart(2, '0')}%
            </span>
            <span className="status-label">progress</span>
          </div>

          {/* Hint for desktop */}
          <div className="lock-keys-hint" aria-hidden="true">
            <span className="key-cap">hold</span>
            <span className="hint-arrow">—</span>
            <span>press & hold the lock</span>
          </div>
        </div>
      </main>

      {/* Bottom meta */}
      <footer className="lock-footer">
        <div className="footer-left">
          <span className="footer-kicker">Cinematic Experience</span>
          <span className="footer-title">Low Agricultural Production in Pakistan</span>
        </div>
        <div className="footer-right">
          <span className="footer-kicker right">Crafted for presentation</span>
          <span className="footer-dots" aria-hidden="true">
            <i /><i /><i className="active" />
          </span>
        </div>
      </footer>

      {/* Unlock shimmer overlay */}
      <div className={`unlock-shimmer ${showCompletion ? 'active' : ''}`} aria-hidden="true" />

      {/* Screen exit veil */}
      <div className={`screen-veil ${isUnlocked ? 'active' : ''}`} aria-hidden="true" />
    </div>
  )
}
