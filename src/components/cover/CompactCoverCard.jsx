import React from 'react'
import { motion } from 'motion/react'

export default function CompactCoverCard({ onExpand }) {
  return (
    <motion.button
      layoutId="cover-card"
      className="cc-card"
      onClick={onExpand}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
      aria-label="Click to expand cover profile"
    >
      <div className="cc-top">
        <span className="cc-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M8 9h8M8 13h8M8 17h5" />
          </svg>
        </span>
        <span className="cc-kicker">COVER PROFILE</span>
      </div>
      <h3 className="cc-title">Fawad&apos;s Core Presentation</h3>
      <p className="cc-sub">Low Agricultural Production in Pakistan</p>
      <div className="cc-cta">
        <span>CLICK TO EXPAND</span>
        <motion.span
          className="cc-arrow"
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          →
        </motion.span>
      </div>
      <span className="cc-corner tl" aria-hidden="true" />
      <span className="cc-corner br" aria-hidden="true" />
    </motion.button>
  )
}
