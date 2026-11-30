import { useEffect, useRef, useState, useCallback } from 'react'
import { WELCOME_AUDIO, SPEECH_FALLBACK_TEXT } from '../config/presentationConfig'

/**
 * useWelcomeAudio
 * Manages custom MP3 + Web Speech fallback
 * - Attempts HTML5 Audio first, on failure uses speechSynthesis
 * - Provides isPlaying, isMuted, hasError, needsTap, play, pause, mute, replay
 */
export default function useWelcomeAudio({ active, onComplete }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [needsTap, setNeedsTap] = useState(false)
  const [usingSpeech, setUsingSpeech] = useState(false)
  const onCompleteRef = useRef(onComplete)
  const hasAttemptedRef = useRef(false)
  const utteranceRef = useRef(null)

  useEffect(() => { onCompleteRef.current = onComplete }, [onComplete])

  const cleanupSpeech = useCallback(() => {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    } catch {}
    utteranceRef.current = null
  }, [])

  const cleanupAudio = useCallback(() => {
    const a = audioRef.current
    if (a) {
      try {
        a.pause()
        a.removeAttribute('src')
        a.load()
      } catch {}
      a.onended = null
      a.onplay = null
      a.onpause = null
      a.onerror = null
    }
  }, [])

  const handleCompleteOnce = useCallback(() => {
    setIsPlaying(false)
    if (onCompleteRef.current) onCompleteRef.current()
  }, [])

  const speakFallback = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setHasError(true)
      return
    }
    try {
      cleanupAudio()
      cleanupSpeech()
      const utterance = new SpeechSynthesisUtterance(SPEECH_FALLBACK_TEXT)
      utterance.rate = 0.92
      utterance.pitch = 1
      utterance.volume = isMuted ? 0 : 1
      // Prefer English voice
      const voices = window.speechSynthesis.getVoices()
      const enVoice = voices.find(v => v.lang.startsWith('en')) || voices[0]
      if (enVoice) utterance.voice = enVoice
      utterance.onstart = () => { setIsPlaying(true); setUsingSpeech(true); setNeedsTap(false) }
      utterance.onend = () => handleCompleteOnce()
      utterance.onerror = () => { setHasError(true); setIsPlaying(false) }
      utteranceRef.current = utterance
      window.speechSynthesis.speak(utterance)
      setUsingSpeech(true)
    } catch {
      setHasError(true)
    }
  }, [isMuted, cleanupAudio, cleanupSpeech, handleCompleteOnce])

  const tryPlayAudio = useCallback(() => {
    if (hasAttemptedRef.current && !hasError) return
    hasAttemptedRef.current = true
    const audio = audioRef.current
    if (!audio) return

    // Reset
    audio.onended = () => handleCompleteOnce()
    audio.onplay = () => { setIsPlaying(true); setNeedsTap(false); setHasError(false) }
    audio.onpause = () => { if (!audio.ended) setIsPlaying(false) }
    audio.onerror = () => {
      setHasError(true)
      speakFallback()
    }

    // Attempt play
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
          setNeedsTap(false)
        })
        .catch(() => {
          // Autoplay blocked
          setNeedsTap(true)
          setHasError(false)
        })
    }
  }, [hasError, handleCompleteOnce, speakFallback])

  // Initialize audio element when active
  useEffect(() => {
    if (!active) return
    // Create audio element lazily
    if (!audioRef.current) {
      const a = new Audio()
      a.preload = 'auto'
      a.src = WELCOME_AUDIO
      a.volume = isMuted ? 0 : 1
      a.crossOrigin = 'anonymous'
      audioRef.current = a
    } else {
      audioRef.current.src = WELCOME_AUDIO
    }
    // Small delay to ensure user activation still counts (Phase 1 hold was user gesture, but transition is async)
    // Try immediately, if blocked we show Tap
    const t = setTimeout(() => tryPlayAudio(), 80)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  // Update volume on mute change
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : 1
    if (utteranceRef.current) utteranceRef.current.volume = isMuted ? 0 : 1
    // For speech, we can't change mid-utterance volume easily, but set flag
  }, [isMuted])

  // Cleanup when inactive
  useEffect(() => {
    if (!active) {
      setIsPlaying(false)
      setNeedsTap(false)
      cleanupAudio()
      cleanupSpeech()
      hasAttemptedRef.current = false
      setUsingSpeech(false)
      setHasError(false)
    }
    return () => {
      // also clean on unmount
      if (!active) {
        cleanupAudio()
        cleanupSpeech()
      }
    }
  }, [active, cleanupAudio, cleanupSpeech])

  // Handle bfcache / visibility
  useEffect(() => {
    const onVoicesChanged = () => {}
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged)
      return () => window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged)
    }
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted(m => !m)
  }, [])

  const replay = useCallback(() => {
    // Stop current
    cleanupSpeech()
    if (audioRef.current) {
      try {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      } catch {}
    }
    hasAttemptedRef.current = false
    setHasError(false)
    setNeedsTap(false)
    setUsingSpeech(false)
    // Replay - try audio first
    setTimeout(() => tryPlayAudio(), 50)
  }, [cleanupSpeech, tryPlayAudio])

  const handleTapToEnable = useCallback(() => {
    setNeedsTap(false)
    // Try audio again, if fails fallback to speech
    if (audioRef.current) {
      const p = audioRef.current.play()
      if (p) {
        p.then(() => setIsPlaying(true))
         .catch(() => speakFallback())
      } else {
        speakFallback()
      }
    } else {
      speakFallback()
    }
  }, [speakFallback])

  const stopAll = useCallback(() => {
    setIsPlaying(false)
    cleanupAudio()
    cleanupSpeech()
  }, [cleanupAudio, cleanupSpeech])

  return {
    isPlaying,
    isMuted,
    hasError,
    needsTap,
    usingSpeech,
    toggleMute,
    replay,
    handleTapToEnable,
    stopAll,
  }
}
