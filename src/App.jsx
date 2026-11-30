import React, { useState, useCallback } from 'react'
import LockScreen from './components/LockScreen'
import UnlockTransition from './components/UnlockTransition'
import Phase2Welcome from './phases/Phase2Welcome'

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)

  const handleUnlock = useCallback(() => {
    setIsUnlocked(true)
  }, [])

  return (
    <div className="app-root">
      <UnlockTransition
        isUnlocked={isUnlocked}
        lockScreen={<LockScreen onUnlock={handleUnlock} />}
        phase2={<Phase2Welcome />}
      />
    </div>
  )
}
