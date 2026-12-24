import { DoorOpen } from 'lucide-react'
import { codeLength, escapeScore, formatTime } from '../game/constants'
import RewardPoster from './RewardPoster'

export default function VictoryScreen({ elapsedMs, code, onReset }) {
  const length = codeLength(code)
  const score = escapeScore(elapsedMs, length)
  return (
    <div className="fixed inset-0 z-20 overflow-auto bg-black/80 p-4 backdrop-blur-sm">
      <div className="victory-card panel mx-auto w-full max-w-5xl rounded-2xl p-6 text-center md:p-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/10 text-emerald-300 shadow-[0_0_30px_rgba(57,255,156,0.35)]">
          <DoorOpen size={30} />
        </div>
        <p className="font-display text-xs tracking-[0.35em] text-emerald-300/80">
          EVADARE REUȘITĂ
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-[0.16em] text-emerald-100">
          SEIF DEBLOCAT
        </h2>
        <p className="mt-4 text-lg text-emerald-100/80">
          Toate protocoalele au rămas stabile. Ai ieșit din THE VAULT.
        </p>
        <p className="mt-6 font-mono-tech text-sm tracking-widest text-cyan-200/70">
          TIMP TOTAL
        </p>
        <p className="font-mono-tech text-4xl text-emerald-300">
          {formatTime(elapsedMs)}
        </p>
        <p className="mt-6 font-mono-tech text-sm tracking-widest text-amber-200/80">
          SCOR FINAL
        </p>
        <p className="font-mono-tech text-5xl text-amber-200">
          {score.total.toLocaleString('ro-RO')}
        </p>
        <p className="mt-3 text-sm text-emerald-50/75">
          Scorul crește dacă termini mai repede și dacă parola e mai scurtă.
        </p>
        <div className="mt-4 grid gap-2 text-left sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3">
            <p className="font-mono-tech text-[11px] tracking-widest text-cyan-200/70">
              PUNCTE TIMP
            </p>
            <p className="font-mono-tech text-2xl text-cyan-100">
              {score.timePoints.toLocaleString('ro-RO')}
            </p>
            <p className="text-sm text-emerald-50/65">{formatTime(elapsedMs)}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3">
            <p className="font-mono-tech text-[11px] tracking-widest text-cyan-200/70">
              PUNCTE LUNGIME
            </p>
            <p className="font-mono-tech text-2xl text-cyan-100">
              {score.lengthPoints.toLocaleString('ro-RO')}
            </p>
            <p className="text-sm text-emerald-50/65">{length} caractere</p>
          </div>
        </div>
        <RewardPoster />
        <button
          type="button"
          onClick={onReset}
          className="mt-8 rounded-xl border border-emerald-300/40 bg-emerald-400/15 px-6 py-3 font-display tracking-[0.18em] text-emerald-100 transition hover:bg-emerald-400/25"
        >
          JOACĂ DIN NOU
        </button>
      </div>
    </div>
  )
}
