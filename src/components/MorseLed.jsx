import { useEffect, useRef, useState } from 'react'
import { morseTimeline } from '../game/constants'

const UNIT_MS = 180

export default function MorseLed() {
  const [playing, setPlaying] = useState(false)
  const [on, setOn] = useState(false)
  const playingRef = useRef(false)

  useEffect(() => {
    playingRef.current = playing
  }, [playing])

  useEffect(() => {
    if (!playing) {
      setOn(false)
      return undefined
    }

    const steps = morseTimeline()
    let stepIndex = 0
    let timer = 0

    const play = () => {
      if (stepIndex >= steps.length) {
        setOn(false)
        setPlaying(false)
        return
      }
      const step = steps[stepIndex]
      setOn(step.on)
      timer = window.setTimeout(() => {
        stepIndex += 1
        play()
      }, step.units * UNIT_MS)
    }

    play()
    return () => window.clearTimeout(timer)
  }, [playing])

  function startFromBeginning() {
    if (playingRef.current) return
    setPlaying(true)
  }

  return (
    <button
      type="button"
      onClick={startFromBeginning}
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition ${
        playing
          ? 'border-emerald-300/50 bg-emerald-400/15'
          : 'border-emerald-400/20 bg-black/30 hover:bg-emerald-400/10'
      }`}
      aria-pressed={playing}
      title={playing ? 'Semnalul Morse rulează' : 'Pornește semnalul Morse de la început'}
    >
      <span
        className={`morse-led inline-block h-3 w-3 rounded-full ${on ? 'morse-led-on' : ''}`}
        aria-hidden="true"
      />
      <span className="font-mono-tech text-[11px] tracking-widest text-emerald-200/70">
        {playing ? 'SEMNAL MORSE' : 'SEMNAL MORSE · APASĂ'}
      </span>
    </button>
  )
}
