import React from 'react'
import { motion } from 'motion/react'

export default function PresenterIdentity({ name, photo }) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="pi-wrap">
      <motion.div
        className="pi-photo"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.18 }}
      >
        {photo ? (
          <img
            src={photo}
            alt={name}
            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'grid' }}
          />
        ) : null}
        <div className="pi-avatar" style={{ display: photo ? 'none' : 'grid' }} aria-hidden="true">
          {initials}
        </div>
      </motion.div>
      <div className="pi-info">
        <div className="pi-kicker">PRESENTED BY</div>
        <h3 className="pi-name">{name}</h3>
        <div className="pi-role">Department of Economics • Pakistan</div>
      </div>
    </div>
  )
}
