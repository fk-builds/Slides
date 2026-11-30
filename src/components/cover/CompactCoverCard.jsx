import React from 'react'
import { motion } from 'motion/react'
import { WarpBackground } from '@/registry/magicui/warp-background'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'

export default function CompactCoverCard({ onExpand }) {
  return (
    <motion.div
      layoutId="cover-card"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
      className="warp-card-wrap"
    >
      <WarpBackground
        className="warp-card-bg"
        beamsPerSide={3}
        beamSize={5}
        beamDelayMax={3}
        beamDuration={4.2}
        gridColor="rgba(0,0,0,0.07)"
        videoSrc="/card-video.mp4"
        videoOpacity={0.52}
      >
        <Card className="warp-card" onClick={onExpand} role="button" tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onExpand()}
          aria-label="Click to expand cover profile"
        >
          <CardContent className="warp-card-content">
            <div className="warp-card-top">
              <span className="warp-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <path d="M8 9h8M8 13h8M8 17h5" />
                </svg>
              </span>
              <span className="warp-kicker">COVER PROFILE</span>
            </div>
            <CardTitle className="warp-title">Fawad&apos;s Core Presentation</CardTitle>
            <CardDescription className="warp-desc">
              Low Agricultural Production in Pakistan — click to explore the full cover profile with presenter identity and topics.
            </CardDescription>
            <div className="warp-cta">
              <span>CLICK TO EXPAND</span>
              <motion.span
                className="warp-arrow"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              >
                →
              </motion.span>
            </div>
          </CardContent>
        </Card>
      </WarpBackground>
      <p className="warp-hint">Tap the card to explore the presentation</p>
    </motion.div>
  )
}
