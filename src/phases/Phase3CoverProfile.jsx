import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { PRESENTATION_CONFIG } from '../config/presentationConfig'
import CompactCoverCard from '../components/cover/CompactCoverCard'
import PresenterIdentity from '../components/cover/PresenterIdentity'
import TeacherCredit from '../components/cover/TeacherCredit'
import TopicsOverview from '../components/cover/TopicsOverview'

export default function Phase3CoverProfile({ onAdvance, active = true }) {
  const [expanded, setExpanded] = useState(false)
  const [hasAdvanced, setHasAdvanced] = useState(false)
  const containerRef = useRef(null)
  const expandedRef = useRef(null)

  const { presenterName, presenterPhoto, teacherName, presentationTitle, topics } = PRESENTATION_CONFIG

  const goToPhase4 = useCallback(() => {
    if (hasAdvanced) return
    setHasAdvanced(true)
    onAdvance?.()
  }, [hasAdvanced, onAdvance])

  // Reset when becoming active
  useEffect(() => {
    if (active) {
      setExpanded(false)
      setHasAdvanced(false)
    }
  }, [active])

  // Wheel to continue — only when expanded and at bottom
  useEffect(() => {
    if (!active || !expanded) return
    const el = expandedRef.current
    if (!el) return
    const onWheel = (e) => {
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 12
      if (atBottom && e.deltaY > 18) {
        e.preventDefault()
        goToPhase4()
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [active, expanded, goToPhase4])

  // Touch swipe
  useEffect(() => {
    if (!active || !expanded) return
    const el = expandedRef.current
    if (!el) return
    let startY = 0
    const onTouchStart = (e) => { startY = e.touches[0].clientY }
    const onTouchMove = (e) => {
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8
      if (!atBottom) return
      // prevent if not at bottom? allow normal scroll
    }
    const onTouchEnd = (e) => {
      const endY = e.changedTouches[0].clientY
      const diff = startY - endY
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 12
      if (atBottom && diff > 40) goToPhase4()
    }
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [active, expanded, goToPhase4])

  return (
    <div ref={containerRef} className={`phase3 ${expanded ? 'is-expanded' : 'is-compact'}`}>
      {/* Header - simple like unlock */}
      <header className="phase3-header-simple">
        <div className="p3-brand-simple">COVER<span> / PROFILE</span></div>
        <div className="p3-phase-simple">Phase 03 — Cover Profile</div>
      </header>

      <div className="phase3-stage">
        <AnimatePresence mode="wait">
          {!expanded ? (
            <motion.div
              key="compact"
              className="phase3-compact-wrap"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
            >
              <motion.div layoutId="cover-card" className="compact-motion-wrap">
                <CompactCoverCard onExpand={() => setExpanded(true)} />
              </motion.div>
              <motion.p
                className="phase3-compact-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                Tap the card to explore the presentation
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              className="phase3-expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.32 }}
            >
              {/* Shared card element morphing to header bar */}
              <motion.div layoutId="cover-card" className="expanded-card-bar" transition={{ type: "spring", stiffness: 340, damping: 28 }}>
                <div className="expanded-bar-left">
                  <span className="bar-icon" aria-hidden="true">◈</span>
                  <span>COVER PROFILE</span>
                  <span className="bar-dot" />
                  <span className="bar-title">Expanded</span>
                </div>
                <button type="button" className="collapse-btn" onClick={() => setExpanded(false)} aria-label="Collapse cover">
                  <span>Collapse</span>
                  <span aria-hidden="true">×</span>
                </button>
              </motion.div>

              <div ref={expandedRef} className="phase3-expanded-scroll">
                {/* Hero */}
                <div className="expanded-hero">
                  <motion.div
                    initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.18 }}
                    className="expanded-title-block"
                  >
                    <div className="expanded-kicker">PRESENTATION</div>
                    <h1 className="expanded-title">{presentationTitle}</h1>
                    <div className="expanded-gold-line" aria-hidden="true" />
                  </motion.div>

                  <div className="expanded-grid">
                    <motion.div
                      className="expanded-left"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.26, type: "spring", stiffness: 280, damping: 22 }}
                    >
                      <PresenterIdentity name={presenterName} photo={presenterPhoto} />
                    </motion.div>
                    <motion.div
                      className="expanded-right"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 280, damping: 22 }}
                    >
                      <TeacherCredit teacherName={teacherName} />
                    </motion.div>
                  </div>
                </div>

                {/* Topics */}
                <TopicsOverview topics={topics} />

                {/* Continue */}
                <motion.div
                  className="phase3-continue"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <button type="button" className="continue-btn" onClick={goToPhase4} aria-label="Continue to presentation">
                    <span>CONTINUE TO PRESENTATION</span>
                    <motion.span
                      className="continue-arrow"
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                      aria-hidden="true"
                    >
                      ↓
                    </motion.span>
                  </button>
                  <span className="continue-hint">Scroll or swipe to continue</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
