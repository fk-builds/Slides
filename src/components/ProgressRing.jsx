import React, { useMemo } from 'react'

/**
 * ProgressRing
 * SVG circular progress using strokeDasharray / strokeDashoffset
 * Props:
 *  - progress: 0..1
 *  - size: diameter px
 *  - strokeWidth
 *  - isHolding
 *  - isUnlocked
 */
export default function ProgressRing({
  progress = 0,
  size = 168,
  strokeWidth = 1.8,
  isHolding = false,
  isUnlocked = false,
}) {
  const radius = useMemo(() => (size - strokeWidth) / 2, [size, strokeWidth])
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius])

  const dashOffset = useMemo(() => {
    // progress 0 => full offset (hidden), 1 => 0 (full ring)
    return circumference * (1 - progress)
  }, [circumference, progress])

  // Gold opacity based on progress for subtle reveal
  const goldOpacity = 0.55 + progress * 0.45
  const trackOpacity = isHolding ? 0.14 : 0.09

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        transform: 'rotate(-90deg)',
        pointerEvents: 'none',
        filter: isUnlocked
          ? 'drop-shadow(0 0 14px rgba(201,169,110,0.55))'
          : isHolding
          ? `drop-shadow(0 0 ${8 + progress * 10}px rgba(201,169,110,${0.22 + progress * 0.18}))`
          : 'drop-shadow(0 0 0 transparent)',
        transition: 'filter 320ms ease',
      }}
    >
      {/* Track - subtle full circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.10)"
        strokeWidth={strokeWidth}
        style={{ opacity: trackOpacity, transition: 'opacity 260ms ease' }}
      />
      {/* Progress arc */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={isUnlocked ? '#E8D5B5' : '#C9A96E'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        style={{
          opacity: isUnlocked ? 1 : goldOpacity,
          transition: 'stroke 300ms ease, opacity 220ms ease',
        }}
      />
      {/* Secondary thin accent track for depth - only when holding */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius - 6}
        fill="none"
        stroke="rgba(201,169,110,0.08)"
        strokeWidth={0.8}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={circumference * (1 - progress * 0.6)}
        strokeLinecap="round"
        style={{
          opacity: isHolding || isUnlocked ? 0.6 : 0,
          transition: 'opacity 400ms ease',
        }}
      />
    </svg>
  )
}
