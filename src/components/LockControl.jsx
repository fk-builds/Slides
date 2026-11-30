import React, { useMemo } from 'react'
import ProgressRing from './ProgressRing'

export default function LockControl({
  progress = 0,
  isHolding = false,
  isUnlocked = false,
  percentage = 0,
  handlers = {},
}) {
  const scale = useMemo(() => {
    if (isUnlocked) return 1.06
    if (isHolding) return 1 + progress * 0.045
    return 1
  }, [isHolding, isUnlocked, progress])

  const glowIntensity = isUnlocked ? 1 : progress * 0.9

  return (
    <div className="lock-control-wrap">
      {/* Glow halo */}
      <div
        className="lock-glow"
        aria-hidden="true"
        style={{
          opacity: isHolding || isUnlocked ? 0.55 + glowIntensity * 0.35 : 0,
          transform: `scale(${1 + glowIntensity * 0.18})`,
        }}
      />

      {/* Main control */}
      <button
        type="button"
        className={`lock-control ${isHolding ? 'is-holding' : ''} ${isUnlocked ? 'is-unlocked' : ''}`}
        style={{
          transform: `scale(${scale})`,
        }}
        aria-label={isUnlocked ? 'Unlocked' : 'Hold to unlock'}
        {...handlers}
        // Prevent context menu & selection
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        {/* Progress ring */}
        <ProgressRing
          progress={progress}
          isHolding={isHolding}
          isUnlocked={isUnlocked}
          size={168}
          strokeWidth={1.8}
        />

        {/* Inner disc with subtle glass/gradient */}
        <div className="lock-disc">
          {/* Inner subtle border glow */}
          <div className="lock-disc-inner" />

          {/* Lock icon */}
          <div className="lock-icon-wrap" aria-hidden="true">
            {/* Custom premium lock SVG with animated shackle */}
            <svg
              width="44"
              height="48"
              viewBox="0 0 44 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`lock-icon ${isUnlocked ? 'unlocked' : ''}`}
            >
              {/* Shackle - U shape */}
              <g className="lock-shackle">
                <path
                  d="M14 18V11.2C14 6.6 17.6 3 22 3C26.4 3 30 6.6 30 11.2V18"
                  stroke={isUnlocked ? '#E8D5B5' : isHolding ? '#D8C19A' : 'white'}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    transition: 'stroke 300ms ease, transform 520ms cubic-bezier(0.34,1.56,0.64,1)',
                    transformOrigin: '30px 18px',
                    transform: isUnlocked ? 'rotate(-22deg) translateX(2px)' : 'none',
                  }}
                />
                {/* Small gap reveal when unlocked */}
                {isUnlocked && (
                  <path
                    d="M30 18V20"
                    stroke="#E8D5B5"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    opacity="0"
                  />
                )}
              </g>
              {/* Lock body */}
              <rect
                x="8"
                y="17.5"
                width="28"
                height="22"
                rx="4.5"
                fill={isUnlocked ? 'rgba(201,169,110,0.14)' : isHolding ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.04)'}
                stroke={isUnlocked ? '#E8D5B5' : isHolding ? 'rgba(232,213,181,0.95)' : 'rgba(255,255,255,0.88)'}
                strokeWidth="1.55"
                style={{ transition: 'all 320ms ease' }}
              />
              {/* Keyhole */}
              <g className="keyhole">
                <circle
                  cx="22"
                  cy="26.2"
                  r="4.1"
                  fill={isUnlocked ? '#E8D5B5' : 'white'}
                  style={{ transition: 'fill 320ms ease' }}
                />
                <path
                  d="M19.6 29.6L20.2 34.2H23.8L24.4 29.6"
                  fill={isUnlocked ? '#E8D5B5' : 'white'}
                  style={{ transition: 'fill 320ms ease' }}
                />
                {/* Subtle highlight dot on keyhole when holding */}
                <circle
                  cx="20.9"
                  cy="25.1"
                  r="1"
                  fill="rgba(5,5,5,0.28)"
                  opacity={isHolding || isUnlocked ? 1 : 0}
                  style={{ transition: 'opacity 200ms ease' }}
                />
              </g>

              {/* Success check - morphs when unlocked */}
              {isUnlocked && (
                <g className="unlock-check" opacity="1">
                  <path
                    d="M 18 26.5 L 21.2 29.6 L 26.8 23.2"
                    stroke="#050505"
                    strokeWidth="0"
                    fill="none"
                  />
                </g>
              )}
            </svg>

            {/* Pulse dots indicating hold readiness */}
            <div className={`hold-pulse ${isHolding ? 'active' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          {/* Percentage badge - appears during hold */}
          <div
            className="lock-percentage"
            style={{
              opacity: isHolding || isUnlocked ? 1 : 0,
              transform: `translateY(${isHolding || isUnlocked ? '0' : '4px'})`,
            }}
            aria-live="polite"
            aria-atomic="true"
          >
            {isUnlocked ? '100%' : `${percentage}%`}
          </div>
        </div>

        {/* Outer subtle stroke */}
        <div className="lock-outer-stroke" aria-hidden="true" />
      </button>

      {/* Instruction hint - mobile touch action hint */}
      <div className="lock-hint-touch" aria-hidden="true">
        <span className={`touch-indicator ${isHolding ? 'holding' : ''}`} />
      </div>
    </div>
  )
}
