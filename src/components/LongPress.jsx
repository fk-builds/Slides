"use client"

import { motion } from "motion/react"
import { useEffect, useRef, useState } from "react"

const ui = { type: "spring", stiffness: 305, damping: 33 }
const lively = { type: "spring", stiffness: 622, damping: 17 }

const hold = 1
const circumference = 2 * Math.PI * 72

const ringState = {
  locked: "rest",
  holding: "pressed",
  unlocked: "unlocked",
}

const labels = {
  locked: "Hold to unlock",
  holding: "Keep holding",
  unlocked: "Unlocked",
}

export default function LongPress({ onUnlock }) {
  const [state, setState] = useState("locked")

  // After an unlock the ring resets at once, not with a spring
  const wasUnlocked = useRef(false)
  useEffect(() => {
    wasUnlocked.current = state === "unlocked"
  }, [state])

  const unlock = () => {
    navigator.vibrate?.(12)
    setState("unlocked")
  }

  // If onUnlock is provided, trigger Phase 2 transition instead of auto-locking again
  useEffect(() => {
    if (state !== "unlocked") return
    if (onUnlock) {
      const t = setTimeout(() => onUnlock(), 650)
      return () => clearTimeout(t)
    }
    const timeout = setTimeout(() => setState("locked"), 1800)
    return () => clearTimeout(timeout)
  }, [state, onUnlock])

  const isUnlocked = state === "unlocked"

  return (
    <div className="lp-lock">
      <div className="lp-dial">
        <motion.svg
          className="lp-ring"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          aria-hidden="true"
          initial={false}
          animate={isUnlocked ? "unlocked" : "rest"}
          variants={{
            rest: { scale: 1, opacity: 1, transition: { duration: 0 } },
            // The ring pulses out as the lock opens
            unlocked: {
              scale: [1, 1.1],
              opacity: [1, 0],
              transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
            },
          }}
        >
          <circle className="lp-track" cx="80" cy="80" r="72" />
          <motion.circle
            className="lp-progress"
            cx="80"
            cy="80"
            r="72"
            strokeDasharray={circumference}
            // An attribute, not a class rule, so the unlock can turn it green
            stroke="#C9A96E"
            initial={false}
            animate={ringState[state]}
            custom={wasUnlocked.current}
            variants={{
              rest: (fromUnlocked) => ({
                strokeDashoffset: circumference,
                opacity: 0,
                stroke: "#C9A96E",
                transition: fromUnlocked ? { duration: 0 } : ui,
              }),
              pressed: {
                strokeDashoffset: 0,
                opacity: 1,
                transition: {
                  strokeDashoffset: { duration: hold, ease: "linear" },
                  opacity: { duration: 0.1 },
                },
              },
              unlocked: {
                strokeDashoffset: 0,
                opacity: 1,
                stroke: "#2fbf71",
                transition: { duration: 0.2 },
              },
            }}
            // The ring is full after `hold` seconds: unlock while still held
            onAnimationComplete={(definition) =>
              definition === "pressed" && unlock()
            }
          />
        </motion.svg>
        {/*
         * tap={{ hold }} makes a press shorter than `hold` seconds a
         * cancel, so onTapCancel fires and the ring springs back.
         * onTapStart starts filling the ring over the same time.
         */}
        <motion.button
          className="lp-button"
          aria-label="Hold to unlock"
          tap={{ hold }}
          onTapStart={() => !isUnlocked && setState("holding")}
          onTapCancel={() => !isUnlocked && setState("locked")}
          initial={false}
          animate={isUnlocked ? "unlocked" : "rest"}
          whileTap={isUnlocked ? undefined : "pressed"}
          variants={{
            rest: { scale: 1, backgroundColor: "#ffffff", color: "#18222e" },
            pressed: { scale: 0.92 },
            unlocked: {
              scale: 1,
              backgroundColor: "#2fbf71",
              color: "#ffffff",
            },
          }}
          // Colours fade like the JS version's CSS transition, without
          // the spring's overshoot
          transition={{
            ...lively,
            backgroundColor: { duration: 0.3 },
            color: { duration: 0.3 },
          }}
        >
          <svg
            className="lp-icon"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <motion.path
              className="lp-shackle"
              d="M8 11V7.5a4 4 0 0 1 8 0V11"
              variants={{
                rest: { y: 0 },
                pressed: { y: -1 },
                unlocked: { y: -4 },
              }}
              transition={lively}
            />
            <rect
              className="lp-body"
              x="5"
              y="11"
              width="14"
              height="10"
              rx="2.5"
            />
            <circle className="lp-keyhole" cx="12" cy="16" r="1.25" />
          </svg>
        </motion.button>
      </div>
      <motion.p
        key={state}
        className="lp-label"
        aria-live="polite"
        initial={{ opacity: 0, filter: "blur(4px)", y: 4 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={ui}
      >
        {labels[state]}
      </motion.p>
      <Stylesheet />
    </div>
  )
}

function Stylesheet() {
  return (
    <style>{`
      .lp-lock {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        user-select: none;
        -webkit-user-select: none;
      }

      .lp-dial {
        position: relative;
        width: 160px;
        height: 160px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .lp-ring {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .lp-ring circle {
        transform: rotate(-90deg);
        transform-origin: center;
        fill: none;
        stroke-width: 5;
        stroke-linecap: round;
      }

      .lp-track {
        stroke: rgba(255,255,255,0.10);
      }

      .lp-progress {
        /* stroke set via motion prop for gold/green */
      }

      .lp-button {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        border: none;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        background: #ffffff;
        color: #18222e;
        box-shadow:
          0 0 0 1px rgba(255,255,255,0.08),
          0 1px 2px rgba(0,0,0,0.35),
          0 12px 36px rgba(0,0,0,0.45),
          0 0 22px rgba(201,169,110,0.14);
        cursor: pointer;
        touch-action: none;
        -webkit-touch-callout: none;
      }

      .lp-button:focus-visible {
        outline: 2px solid #C9A96E;
        outline-offset: 6px;
      }

      .lp-icon {
        overflow: visible;
      }

      .lp-shackle,
      .lp-body {
        fill: none;
        stroke: currentColor;
        stroke-width: 1.75;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .lp-keyhole {
        fill: currentColor;
      }

      .lp-label {
        margin: 0;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.62);
      }
    `}</style>
  )
}
