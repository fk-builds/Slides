import React from 'react'

export function WarpBackground({ children, className = "", beamsPerSide = 3, beamSize = 6, beamDelayMax = 3, beamDuration = 4, gridColor = "rgba(0,0,0,0.06)", ...props }) {
  return (
    <div className={`warp-bg ${className}`} {...props}>
      {/* Grid */}
      <div className="warp-grid" aria-hidden="true" style={{ '--grid-color': gridColor }} />
      
      {/* Beams - top */}
      <div className="warp-beams top" aria-hidden="true">
        {Array.from({ length: beamsPerSide }).map((_, i) => (
          <div
            key={`t-${i}`}
            className="warp-beam"
            style={{
              '--delay': `${(i * beamDelayMax) / beamsPerSide}s`,
              '--duration': `${beamDuration + i * 0.8}s`,
              '--size': `${beamSize}px`,
              left: `${14 + i * 28}%`,
            }}
          />
        ))}
      </div>
      {/* Beams - bottom */}
      <div className="warp-beams bottom" aria-hidden="true">
        {Array.from({ length: beamsPerSide }).map((_, i) => (
          <div
            key={`b-${i}`}
            className="warp-beam reverse"
            style={{
              '--delay': `${(i * beamDelayMax) / beamsPerSide + 0.6}s`,
              '--duration': `${beamDuration + i * 0.6}s`,
              '--size': `${beamSize}px`,
              left: `${18 + i * 26}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="warp-content">
        {children}
      </div>
    </div>
  )
}
