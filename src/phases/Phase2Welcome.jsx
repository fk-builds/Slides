import React, { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { TEACHER_NAME, PRESENTATION_TITLE, AUTO_ADVANCE_DELAY } from '../config/presentationConfig'
import useWelcomeAudio from '../hooks/useWelcomeAudio'
import AudioVisualizer from '../components/audio/AudioVisualizer'

const wordTransition = { type: "spring", stiffness: 260, damping: 30 }

function SplitWords({ text, delay = 0, className, wordClass, blur = true }) {
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          className={`sw-word ${wordClass || ''}`}
          initial={{ opacity: 0, y: 14, filter: blur ? 'blur(6px)' : 'blur(0px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ ...wordTransition, delay: delay + i * 0.08 }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  )
}

export default function Phase2Welcome({ onAdvance, active = true }) {
  const [revealed, setRevealed] = useState(false)
  const [showTeacher, setShowTeacher] = useState(false)
  const hasAdvancedRef = useRef(false)
  const timerRef = useRef(null)
  const containerRef = useRef(null)

  // Audio
  const {
    isPlaying,
    isMuted,
    needsTap,
    hasError,
    toggleMute,
    replay,
    handleTapToEnable,
    stopAll,
  } = useWelcomeAudio({
    active,
    onComplete: () => {
      // Only auto-advance if not already advanced
      goToPhase3()
    },
  })

  const goToPhase3 = useCallback(() => {
    if (hasAdvancedRef.current) return
    hasAdvancedRef.current = true
    if (timerRef.current) clearTimeout(timerRef.current)
    stopAll()
    onAdvance?.()
  }, [onAdvance, stopAll])

  // Reveal sequence
  useEffect(() => {
    if (!active) return
    const t1 = setTimeout(() => setRevealed(true), 120)
    const t2 = setTimeout(() => setShowTeacher(true), 520)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [active])

  // Fallback timer — only if active and not yet advanced
  useEffect(() => {
    if (!active) return
    hasAdvancedRef.current = false
    timerRef.current = setTimeout(() => {
      goToPhase3()
    }, AUTO_ADVANCE_DELAY)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [active, goToPhase3])

  // Cleanup on unmount / inactive
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      // stopAll handled in goToPhase3, but also clean if component unmounts without advance
      // we don't call stopAll here if still active elsewhere — parent controls
    }
  }, [])

  // Manual navigation: wheel
  useEffect(() => {
    if (!active) return
    const el = containerRef.current
    if (!el) return
    const onWheel = (e) => {
      if (e.deltaY > 18) {
        e.preventDefault()
        goToPhase3()
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [active, goToPhase3])

  // Touch swipe
  useEffect(() => {
    if (!active) return
    const el = containerRef.current
    if (!el) return
    let startY = 0
    const onTouchStart = (e) => { startY = e.touches[0].clientY }
    const onTouchMove = (e) => {
      // prevent scroll bounce
      if (active) e.preventDefault()
    }
    const onTouchEnd = (e) => {
      const endY = e.changedTouches[0].clientY
      const diff = startY - endY
      if (diff > 40) goToPhase3() // swipe up
    }
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [active, goToPhase3])

  return (
    <div ref={containerRef} className={`phase2-cinematic ${active ? 'active' : ''} ${revealed ? 'revealed' : ''}`}>
      {/* Background */}
      <div className="p2c-bg" aria-hidden="true">
        <div className="p2c-gradient" />
        <div className="p2c-vignette" />
        <div className="p2c-grain" />
        <div className="p2c-gold-wash" />
        <div className="p2c-orb orb1" />
        <div className="p2c-orb orb2" />
      </div>

      {/* Top bar */}
      <header className="p2c-header">
        <div className="p2c-brand">CINEMATIC<span> • WELCOME</span></div>
        <div className="p2c-phase">Phase 02 — Teacher Welcome</div>
      </header>

      {/* Center composition */}
      <main className="p2c-center">
        {/* Eyebrow */}
        <motion.div
          className="p2c-eyebrow"
          initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
          animate={revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ ...wordTransition, delay: 0.1 }}
        >
          <span className="eyebrow-line" aria-hidden="true" />
          <SplitWords text="AN HONOUR TO WELCOME" delay={0.18} className="eyebrow-text" />
          <span className="eyebrow-line" aria-hidden="true" />
        </motion.div>

        {/* Respected + Teacher Name */}
        <div className="p2c-teacher-block">
          <motion.div
            className="p2c-respected"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ ...wordTransition, delay: 0.42 }}
          >
            RESPECTED
          </motion.div>

          {/* Teacher name — strongest emphasis, gold */}
          <AnimatePresence>
            {showTeacher && (
              <motion.h1
                className="p2c-teacher-name"
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)', scale: 0.98 }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 22, delay: 0.1 }}
              >
                {TEACHER_NAME.split(' ').map((w, i) => (
                  <motion.span
                    key={w + i}
                    className="teacher-word"
                    initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ ...wordTransition, delay: 0.22 + i * 0.09 }}
                    style={{ display: 'inline-block', marginRight: '0.22em' }}
                  >
                    {w}
                  </motion.span>
                ))}
              </motion.h1>
            )}
          </AnimatePresence>
          <motion.div
            className="p2c-gold-line"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={showTeacher ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
            aria-hidden="true"
          />
        </div>

        {/* Welcome lines */}
        <div className="p2c-lines">
          <motion.p
            className="p2c-line"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ ...wordTransition, delay: 0.72 }}
          >
            <SplitWords text="Welcome to our presentation." delay={0.78} />
          </motion.p>
          <motion.p
            className="p2c-line muted"
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ ...wordTransition, delay: 0.88 }}
          >
            <SplitWords text={`on ${PRESENTATION_TITLE}`} delay={0.94} />
          </motion.p>
          <motion.p
            className="p2c-cta"
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ ...wordTransition, delay: 1.04 }}
          >
            <SplitWords text="Let's begin this journey." delay={1.1} />
          </motion.p>
        </div>

        {/* Audio visualizer + controls */}
        <motion.div
          className="p2c-audio-row"
          initial={{ opacity: 0, y: 12 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.18, duration: 0.6, ease: [0.22,1,0.36,1] }}
        >
          <AudioVisualizer isPlaying={isPlaying} isMuted={isMuted} />
          <div className="p2c-audio-controls">
            <button type="button" className="av-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
            <button type="button" className="av-btn" onClick={replay} aria-label="Replay welcome">
              Replay
            </button>
            <span className="av-status">
              {hasError ? 'Audio unavailable — using speech' : isPlaying ? 'Voice playing' : 'Ready'}
            </span>
          </div>
        </motion.div>

        {/* Tap to enable audio */}
        <AnimatePresence>
          {needsTap && (
            <motion.button
              className="p2c-tap-audio"
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32 }}
              onClick={handleTapToEnable}
            >
              <span className="tap-dot" aria-hidden="true" />
              Tap to enable audio
            </motion.button>
          )}
        </AnimatePresence>
      </main>

      {/* Manual navigation */}
      <motion.div
        className="p2c-continue"
        initial={{ opacity: 0, y: 8 }}
        animate={revealed ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.35, duration: 0.5 }}
      >
        <button type="button" className="continue-btn" onClick={goToPhase3} aria-label="Continue to next phase">
          <span>SCROLL TO CONTINUE</span>
          <motion.span
            className="continue-arrow"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            ↓
          </motion.span>
        </button>
      </motion.div>

      {/* Veil for exit */}
      <div className="p2c-veil" aria-hidden="true" />
    </div>
  )
}
