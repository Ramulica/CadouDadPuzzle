import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { MORSE_CODE } from '../game/constants'

const LETTERS = Object.entries(MORSE_CODE)

function MorseMarks({ pattern }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={pattern}>
      {[...pattern].map((mark, index) =>
        mark === '.' ? (
          <span key={`${pattern}-${index}`} className="morse-dot" />
        ) : (
          <span key={`${pattern}-${index}`} className="morse-dash" />
        ),
      )}
    </span>
  )
}

export default function MorseManual() {
  const [open, setOpen] = useState(false)

  return (
    <section className="rounded-lg border border-emerald-400/20 bg-black/25 px-3 py-2">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={open}
      >
        <span className="font-mono-tech text-[11px] tracking-widest text-emerald-200/60">
          MANUAL MORSE
        </span>
        <ChevronDown
          size={16}
          className={`text-emerald-200/70 transition ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="mt-2">
          <p className="text-sm text-emerald-50/75">
            Punct scurt, linie lungă. Între litere LED-ul stă stins mai mult.
            Apasă semnalul o dată: rulează o singură dată, apoi se oprește.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {LETTERS.map(([letter, pattern]) => (
              <div
                key={letter}
                className="flex items-center justify-between rounded-md border border-white/10 bg-black/30 px-2 py-1.5"
              >
                <span className="font-display text-sm tracking-[0.16em] text-emerald-100">
                  {letter.toUpperCase()}
                </span>
                <MorseMarks pattern={pattern} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
