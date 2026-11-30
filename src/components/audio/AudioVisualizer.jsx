import React, { useEffect, useState } from 'react'

export default function AudioVisualizer({ isPlaying, isMuted }) {
  const [bars, setBars] = useState([0.2, 0.4, 0.6, 0.8, 0.6, 0.4])
  const active = isPlaying && !isMuted

  useEffect(() => {
    if (!active) {
      setBars([0.18, 0.22, 0.28, 0.32, 0.28, 0.22])
      return
    }
    let raf
    let t = 0
    const tick = () => {
      t += 0.12
      setBars(prev => prev.map((_, i) => {
        const base = 0.35 + Math.sin(t + i * 0.9) * 0.35 + Math.cos(t * 0.7 + i) * 0.12
        return Math.max(0.12, Math.min(1, base))
      }))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active])

  return (
    <div className={`av-wrap ${active ? 'playing' : 'idle'}`} aria-hidden="true">
      <div className="av-bars">
        {bars.map((h, i) => (
          <span
            key={i}
            className="av-bar"
            style={{
              height: `${10 + h * 22}px`,
              opacity: active ? 0.95 : 0.28,
              background: i % 2 === 0 ? '#000000' : 'rgba(0,0,0,0.32)',
              transition: active ? 'height 120ms linear' : 'height 420ms ease, opacity 320ms ease',
              transitionDelay: `${i * 18}ms`,
            }}
          />
        ))}
      </div>
      <span className="av-label">{isMuted ? 'Muted' : active ? 'Playing' : 'Paused'}</span>
    </div>
  )
}
