import React from 'react'
import { motion } from 'motion/react'

export default function TopicsOverview({ topics = [] }) {
  return (
    <div className="to-wrap">
      <div className="to-header">
        <span className="to-kicker">TOPICS COVERED</span>
        <span className="to-count">{String(topics.length).padStart(2, '0')} Sections</span>
      </div>
      <div className="to-list">
        {topics.map((t, i) => (
          <motion.div
            key={t + i}
            className="to-item"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.22 + i * 0.06 }}
          >
            <span className="to-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="to-title">{t}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
