import { Clock3, RotateCcw, Search, Shield, Unlock } from 'lucide-react'
import { TIME_PENALTY_MULTIPLIER, WIDGET_HEX_DISPLAY, formatTime } from '../game/constants'
import MorseLed from './MorseLed'
import MorseManual from './MorseManual'

export default function VaultHeader({
  elapsedMs,
  timePenalty,
  solvedCount,
  totalRules,
  revealedCount,
  pickerOn,
  pickedHex,
  onTogglePicker,
  onReset,
}) {
  return (
    <header className="panel mb-4 rounded-2xl px-4 py-4 md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 shadow-[0_0_18px_rgba(57,255,156,0.25)]"
            data-pick-hex="#39FF9C"
          >
            <Shield size={24} />
          </div>
          <div>
            <p className="font-display text-xs tracking-[0.35em] text-emerald-300/80">
              BUNCĂR SIGMA-9
            </p>
            <h1 className="whitespace-nowrap font-display text-2xl font-extrabold tracking-[0.18em] text-emerald-200 md:text-3xl">
              THE VAULT
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div
            className="rounded-lg border border-yellow-900/40 px-3 py-2 text-stone-950 shadow-[0_0_18px_rgba(250,222,103,0.45)]"
            style={{ background: WIDGET_HEX_DISPLAY }}
            data-pick-hex={WIDGET_HEX_DISPLAY}
          >
            <p className="font-mono-tech text-[11px] tracking-widest text-stone-800">
              CICLU URGENȚĂ
            </p>
            <p className="max-w-[16rem] font-mono-tech text-xs font-semibold leading-snug">
              CULORI → HEX → SEMNE → PROTOCOL → NUME
            </p>
          </div>
          <MorseLed />
          <div className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${
            timePenalty
              ? 'border-red-400/40 bg-red-500/10'
              : 'border-emerald-400/20 bg-black/30'
          }`}>
            <Clock3 size={16} className={timePenalty ? 'text-red-300' : 'text-emerald-300'} />
            <span className={`font-mono-tech text-lg ${timePenalty ? 'text-red-200' : 'text-emerald-200'}`}>
              {formatTime(elapsedMs)}
            </span>
            {timePenalty && (
              <span className="font-mono-tech text-xs tracking-widest text-red-200">
                ×{TIME_PENALTY_MULTIPLIER}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-black/30 px-3 py-2">
            <Unlock size={16} className="text-emerald-300" />
            <span className="font-mono-tech text-emerald-100">
              {solvedCount} / {totalRules} Sisteme Deblocate
            </span>
          </div>
          <div className="rounded-lg border border-amber-300/20 bg-black/30 px-3 py-2 font-mono-tech text-amber-200">
            {revealedCount}/{totalRules} protocoale vizibile
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-red-200 transition hover:bg-red-500/20"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-2 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        <div className="rounded-lg border border-white/10 bg-black/25 px-3 py-2">
          <p className="font-mono-tech text-[11px] tracking-widest text-emerald-200/60">
            JURNAL DE TURĂ
          </p>
          <p className="mt-1 text-sm text-emerald-50/80">
            Notele de acces au fost scoase din jurnalul de tură.
          </p>
        </div>
        <div className="grid gap-2">
        <div className="rounded-lg border border-cyan-400/20 bg-black/25 px-3 py-2">
          <p className="font-mono-tech text-[11px] tracking-widest text-cyan-200/70">
            INSTRUMENT
          </p>
          <button
            type="button"
            data-color-picker="true"
            onClick={onTogglePicker}
            className={`mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 font-display text-xs tracking-[0.16em] transition ${
              pickerOn
                ? 'border-cyan-200 bg-cyan-300/20 text-cyan-50'
                : 'border-cyan-300/30 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/20'
            }`}
          >
            <Search size={16} />
            COLOR PICKER
          </button>
          <p className="mt-2 text-sm text-cyan-50/75">
            {pickerOn
              ? 'Lupa e activă. Apasă orice widget din platformă.'
              : pickedHex
                ? (
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="inline-block h-4 w-4 rounded border border-white/30"
                      style={{ background: pickedHex }}
                      data-pick-hex={pickedHex}
                    />
                    Ultima culoare citită: {pickedHex}
                  </span>
                )
                : 'Pornește lupa, apoi apasă orice widget din platformă.'}
          </p>
        </div>
        <MorseManual />
        </div>
      </div>
    </header>
  )
}
