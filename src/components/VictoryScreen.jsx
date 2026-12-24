import { DoorOpen } from 'lucide-react'
import { formatTime } from '../game/constants'
import RewardPoster from './RewardPoster'

export default function VictoryScreen({ elapsedMs, onReset }) {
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
