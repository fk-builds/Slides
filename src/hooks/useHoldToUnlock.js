import { useState, useRef, useCallback, useEffect } from 'react'

/**
 * useHoldToUnlock
 * Manages hold-to-unlock logic with RAF-based progress and smooth drain.
 * - duration: ms to reach 100% (default 2700)
 * - onComplete: called once when unlock succeeds
 */
export default function useHoldToUnlock({ duration = 2700, onComplete } = {}) {
  const [progress, setProgress] = useState(0)
  const [isHolding, setIsHolding] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)

  const rafRef = useRef(null)
  const startTimeRef = useRef(0)
  const currentProgressRef = useRef(0)
  const isHoldingRef = useRef(false)
  const isUnlockedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  const drainRafRef = useRef(null)

  // Keep refs in sync
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    currentProgressRef.current = progress
  }, [progress])

  useEffect(() => {
    isHoldingRef.current = isHolding
  }, [isHolding])

  useEffect(() => {
    isUnlockedRef.current = isUnlocked
  }, [isUnlocked])

  const cancelAllRafs = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (drainRafRef.current) {
      cancelAnimationFrame(drainRafRef.current)
      drainRafRef.current = null
    }
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => cancelAllRafs()
  }, [cancelAllRafs])

  const tickHold = useCallback(() => {
    if (isUnlockedRef.current) return
    if (!isHoldingRef.current) return

    const elapsed = performance.now() - startTimeRef.current
    let next = elapsed / duration
    if (next >= 1) {
      next = 1
      currentProgressRef.current = 1
      setProgress(1)
      setIsHolding(false)
      isHoldingRef.current = false
      setIsUnlocked(true)
      isUnlockedRef.current = true
      cancelAllRafs()
      if (onCompleteRef.current) {
        // microtask to allow state flush
        queueMicrotask(() => onCompleteRef.current?.())
      }
      return
    }
    currentProgressRef.current = next
    setProgress(next)
    rafRef.current = requestAnimationFrame(tickHold)
  }, [duration, cancelAllRafs])

  const startHold = useCallback((e) => {
    if (isUnlockedRef.current) return
    // prevent duplicate start
    if (isHoldingRef.current) return

    // Cancel any drain animation
    if (drainRafRef.current) {
      cancelAnimationFrame(drainRafRef.current)
      drainRafRef.current = null
    }
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    // Pointer capture for reliability
    try {
      if (e?.currentTarget && e?.pointerId != null && e.currentTarget.setPointerCapture) {
        e.currentTarget.setPointerCapture(e.pointerId)
      }
    } catch {}

    // Prevent context menu / selection
    e?.preventDefault?.()

    setIsHolding(true)
    isHoldingRef.current = true

    // Resume from current progress (handles re-grab during drain)
    const current = currentProgressRef.current
    startTimeRef.current = performance.now() - current * duration

    rafRef.current = requestAnimationFrame(tickHold)
  }, [duration, tickHold])

  const drainToZero = useCallback(() => {
    const startProgress = currentProgressRef.current
    if (startProgress <= 0) {
      setProgress(0)
      currentProgressRef.current = 0
      return
    }
    const drainDuration = 420 // ms
    const drainStart = performance.now()

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

    const tickDrain = () => {
      const elapsed = performance.now() - drainStart
      const t = Math.min(elapsed / drainDuration, 1)
      const eased = easeOutCubic(t)
      const next = startProgress * (1 - eased)
      currentProgressRef.current = next
      setProgress(next)
      if (t < 1) {
        drainRafRef.current = requestAnimationFrame(tickDrain)
      } else {
        drainRafRef.current = null
        currentProgressRef.current = 0
        setProgress(0)
      }
    }
    drainRafRef.current = requestAnimationFrame(tickDrain)
  }, [])

  const stopHold = useCallback((e) => {
    // Release pointer capture
    try {
      if (e?.currentTarget && e?.pointerId != null && e.currentTarget.releasePointerCapture) {
        // Only if has capture
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      }
    } catch {}

    if (isUnlockedRef.current) return
    if (!isHoldingRef.current) return

    isHoldingRef.current = false
    setIsHolding(false)

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    // If not yet complete, drain
    if (currentProgressRef.current < 1 && currentProgressRef.current > 0) {
      drainToZero()
    }
  }, [drainToZero])

  const cancelHold = useCallback((e) => {
    // pointercancel / pointerleave should behave like stop
    stopHold(e)
  }, [stopHold])

  const percentage = Math.round(progress * 100)

  return {
    progress, // 0..1
    percentage,
    isHolding,
    isUnlocked,
    handlers: {
      onPointerDown: startHold,
      onPointerUp: stopHold,
      onPointerLeave: cancelHold,
      onPointerCancel: cancelHold,
    },
    startHold,
    stopHold,
    cancelHold,
  }
}
