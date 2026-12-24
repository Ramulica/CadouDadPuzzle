import { useMemo, useRef, useState } from 'react'
import {
  AtSign,
  GripVertical,
  Hash,
  Palette,
  Power,
  Radio,
  User,
  Zap,
} from 'lucide-react'
import {
  COLORS,
  FLEE_COUNT,
  FREQUENCY_HOLD_MS,
  FREQUENCY_MAX,
  FREQUENCY_MULTIPLIER,
  HOLD_MS,
  KEYS,
  PRESSURE_MAX,
  PRESSURE_MIN,
  TIME_PENALTY_MULTIPLIER,
  CAESAR_WORD,
  PROTOCOL_WORD,
  codeLength,
  countVowels,
  digitSum,
} from '../game/constants'
import {
  COLOR_RULE_ID,
  KEYS_RULE_ID,
  REACTOR_RULE_ID,
  SLIDER_RULE_ID,
  SWITCH_RULE_ID,
  UNLOCK_RULE_ID,
} from '../game/rules'

const KEY_ICONS = {
  colors: Palette,
  hex: Hash,
  marks: AtSign,
  protocol: Radio,
  name: User,
}

function Widget({ title, icon: Icon, children, visible }) {
  if (!visible) return null
  return (
    <section className="rule-enter rounded-xl border border-emerald-400/15 bg-black/25 p-4">
      <div className="mb-3 flex items-center gap-2 text-emerald-200">
        <Icon size={16} />
        <h3 className="font-display text-xs tracking-[0.2em]">{title}</h3>
      </div>
      {children}
    </section>
  )
}

function Toggle({ id, on, onToggle }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(id)}
      className={`flex flex-1 flex-col items-center gap-2 rounded-xl border px-3 py-3 transition ${
        on
          ? 'border-emerald-300/50 bg-emerald-400/15 text-emerald-200'
          : 'border-white/10 bg-white/5 text-emerald-100/50'
      }`}
    >
      <span className="font-display text-sm tracking-[0.2em]">{id}</span>
      <span
        className={`relative h-8 w-14 rounded-full border ${
          on ? 'border-emerald-300/60 bg-emerald-400/30' : 'border-white/15 bg-black/40'
        }`}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full transition ${
            on ? 'left-7 bg-emerald-300 shadow-[0_0_10px_#39ff9c]' : 'left-0.5 bg-zinc-400'
          }`}
        />
      </span>
      <span className="font-mono-tech text-xs">{on ? 'ON' : 'OFF'}</span>
    </button>
  )
}

export default function ControlPanel({
  state,
  revealedCount,
  coreStable,
  switchIds,
  onCode,
  onFrequency,
  onToggleSwitch,
  onColor,
  onPump,
  onReorderKeys,
  onFlee,
  onUnlock,
}) {
  const [dragIndex, setDragIndex] = useState(null)
  const arenaRef = useRef(null)
  const [buttonPos, setButtonPos] = useState({ x: 50, y: 58 })

  const vowels = countVowels(state.code)
  const sum = digitSum(state.code)
  const targetFreq = codeLength(state.code) * FREQUENCY_MULTIPLIER
  const freqHoldPct = Math.min(100, (state.frequencyHoldMs / FREQUENCY_HOLD_MS) * 100)
  const caught = state.fleeCount >= FLEE_COUNT
  const holdReady = state.stableMs >= HOLD_MS
  const holdPct = Math.min(100, (state.stableMs / HOLD_MS) * 100)

  const keyMeta = useMemo(
    () => Object.fromEntries(KEYS.map((key) => [key.id, key])),
    [],
  )

  function fleeButton() {
    if (caught) return
    const arena = arenaRef.current
    if (arena) {
      const nextX = 12 + Math.random() * 70
      const nextY = 18 + Math.random() * 60
      setButtonPos({ x: nextX, y: nextY })
    }
    onFlee()
  }

  function handleUnlockPointer(event) {
    if (caught) return false
    event.preventDefault()
    fleeButton()
    return true
  }

  return (
    <section className="panel rounded-2xl p-4 md:p-5">
      <div className="mb-4">
        <p className="panel-title font-display text-xs text-emerald-300/70">
          CONSOLĂ OPERAȚIONALĂ
        </p>
        <h2 className="font-display text-xl tracking-[0.14em] text-emerald-100">
          PANOU DE CONTROL
        </h2>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2 text-sm md:grid-cols-5">
        <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
          <p className="font-mono-tech text-[11px] text-emerald-200/60">LUNGIME</p>
          <p className="font-mono-tech text-lg text-emerald-200">{codeLength(state.code)}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
          <p className="font-mono-tech text-[11px] text-emerald-200/60">SUMĂ CIFRE</p>
          <p className="font-mono-tech text-lg text-emerald-200">{sum}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
          <p className="font-mono-tech text-[11px] text-emerald-200/60">VOCALE</p>
          <p className="font-mono-tech text-lg text-emerald-200">{vowels}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
          <p className="font-mono-tech text-[11px] text-emerald-200/60">PROTOCOL</p>
          <p className="font-mono-tech text-lg text-cyan-200">{PROTOCOL_WORD}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
          <p className="font-mono-tech text-[11px] text-emerald-200/60">CONTROL</p>
          <p className="font-mono-tech text-lg text-amber-200">{CAESAR_WORD}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <section className="rounded-xl border border-emerald-400/15 bg-black/25 p-4">
          <label className="mb-2 block font-display text-xs tracking-[0.2em] text-emerald-200">
            COD DE ACCES
          </label>
          <p className="mb-2 text-sm text-emerald-100/70">
            Observatie: codul se scrie fara diacritice. Toate informatiile necesare sunt gasibile in aplicatie.
          </p>
          <input
            value={state.code}
            onChange={(event) => onCode(event.target.value)}
            spellCheck={false}
            autoComplete="off"
            placeholder="introdu secventa..."
            className="font-mono-tech w-full rounded-xl border border-emerald-400/30 bg-[#07110c] px-4 py-3 text-lg tracking-[0.12em] text-emerald-100 outline-none ring-emerald-300/40 placeholder:text-emerald-100/25 focus:ring-2"
          />
        </section>

        <Widget title="FRECVENȚĂ REZONANTĂ" icon={Radio} visible={revealedCount >= SLIDER_RULE_ID}>
          <div className="mb-2 flex items-center justify-between font-mono-tech text-sm text-emerald-200">
            <span>0</span>
            <span className="text-lg">{state.frequency} Hz</span>
            <span>{FREQUENCY_MAX}</span>
          </div>
          <input
            type="range"
            min="0"
            max={FREQUENCY_MAX}
            value={state.frequency}
            onChange={(event) => onFrequency(event.target.value)}
          />
          <p className="mt-2 text-sm text-emerald-100/60">
            Pune sliderul pe varianta aleasă și așteaptă 2 secunde. Ținta curentă:{' '}
            {Math.min(targetFreq, FREQUENCY_MAX)}
            {targetFreq > FREQUENCY_MAX ? '+' : ''}.
          </p>
          <div className="mt-3">
            <div className="mb-1 flex justify-between font-mono-tech text-xs text-emerald-100/70">
              <span>HOLD FRECVENȚĂ</span>
              <span>
                {(state.frequencyHoldMs / 1000).toFixed(1)}s / {(FREQUENCY_HOLD_MS / 1000).toFixed(1)}s
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-black/50">
              <div
                className={`hold-fill h-full ${
                  state.frequency === targetFreq ? 'bg-emerald-400' : 'bg-red-400'
                }`}
                style={{ width: `${freqHoldPct}%` }}
              />
            </div>
          </div>
        </Widget>

        <Widget title="COMUTATOARE A–D" icon={Power} visible={revealedCount >= SWITCH_RULE_ID}>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {switchIds.map((id) => (
              <Toggle
                key={id}
                id={id}
                on={state.switches[id]}
                onToggle={onToggleSwitch}
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-amber-200/80">
            A inversează A, B și D. B inversează A și B. C inversează B, C și D. D inversează C și D.
          </p>
        </Widget>

        <Widget title="SPECTRU LUMINOS" icon={Zap} visible={revealedCount >= COLOR_RULE_ID}>
          <p className="mb-3 text-sm text-emerald-100/65">
            Alege culoarea complementară a culorii scrise în cod.
          </p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
            {COLORS.map((color) => {
              const active = state.color === color.id
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => onColor(color.id)}
                  data-pick-hex={color.hex}
                  className={`rounded-xl border px-3 py-3 text-left transition ${
                    active ? 'border-white/40 bg-white/10' : 'border-white/10 bg-black/30'
                  }`}
                  style={{
                    boxShadow: active ? `0 0 18px ${color.glow}` : 'none',
                  }}
                >
                  <span
                    className="mb-2 block h-8 w-8 rounded-full"
                    style={{
                      background: color.hex,
                      boxShadow: `0 0 16px ${color.glow}`,
                      opacity: active ? 1 : 0.45,
                    }}
                  />
                  <span className="font-display text-xs tracking-[0.16em] text-emerald-50">
                    {color.label}
                  </span>
                  <span className="mt-1 block font-mono-tech text-[11px] text-emerald-100/55">
                    {color.words.join(' / ')}
                  </span>
                </button>
              )
            })}
          </div>
        </Widget>

        <Widget title="REACTOR DE PRESIUNE" icon={Zap} visible={revealedCount >= REACTOR_RULE_ID}>
          <div className="mb-2 flex items-center justify-between font-mono-tech text-sm">
            <span className="text-emerald-200">{state.pressure.toFixed(1)}%</span>
            <span className="text-emerald-100/60">
              zonă sigură {PRESSURE_MIN}–{PRESSURE_MAX}%
            </span>
          </div>
          <div className="relative h-5 overflow-hidden rounded-full bg-black/50">
            <div
              className="absolute inset-y-0 bg-emerald-400/20"
              style={{ left: `${PRESSURE_MIN}%`, width: `${PRESSURE_MAX - PRESSURE_MIN}%` }}
            />
            <div
              className={`absolute inset-y-0 left-0 ${
                state.pressure >= PRESSURE_MIN && state.pressure <= PRESSURE_MAX
                  ? 'bg-emerald-400'
                  : 'bg-red-500'
              }`}
              style={{ width: `${state.pressure}%` }}
            />
          </div>
          <button
            type="button"
            onClick={onPump}
            className="mt-3 w-full rounded-xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 font-display tracking-[0.18em] text-cyan-100 transition hover:bg-cyan-400/20"
          >
            POMPEAZĂ
          </button>
          {(state.pressure < PRESSURE_MIN || state.pressure > PRESSURE_MAX) && (
            <p className="mt-2 text-sm text-red-200">
              Presiunea e în afara zonei. Timpul trece de {TIME_PENALTY_MULTIPLIER} ori mai repede.
            </p>
          )}
        </Widget>

        <Widget title="ALINIERE COD" icon={GripVertical} visible={revealedCount >= KEYS_RULE_ID}>
          <p className="mb-3 text-sm text-emerald-100/65">
            Trage bucățile din cod sau folosește săgețile. Ordinea corectă este scrisă în antet.
          </p>
          <div className="grid gap-2">
            {state.keys.map((keyId, index) => {
              const meta = keyMeta[keyId]
              const Icon = KEY_ICONS[keyId]
              return (
                <div
                  key={keyId}
                  draggable
                  onDragStart={() => setDragIndex(index)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => {
                    if (dragIndex !== null) onReorderKeys(dragIndex, index)
                    setDragIndex(null)
                  }}
                  className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-3"
                >
                  <GripVertical size={16} className="text-emerald-200/50" />
                  <Icon size={18} className="text-emerald-300" />
                  <span className="flex-1 font-display tracking-[0.16em] text-emerald-100">
                    {meta.label}
                  </span>
                  <button
                    type="button"
                    className="rounded border border-white/10 px-2 py-1 text-sm disabled:opacity-30"
                    disabled={index === 0}
                    onClick={() => onReorderKeys(index, index - 1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="rounded border border-white/10 px-2 py-1 text-sm disabled:opacity-30"
                    disabled={index === state.keys.length - 1}
                    onClick={() => onReorderKeys(index, index + 1)}
                  >
                    ↓
                  </button>
                </div>
              )
            })}
          </div>
        </Widget>

        {revealedCount >= UNLOCK_RULE_ID && (
          <section className="rule-enter rounded-xl border border-amber-300/25 bg-amber-300/5 p-4">
            <h3 className="mb-2 font-display text-xs tracking-[0.2em] text-amber-200">
              SECVENȚĂ FINALĂ
            </h3>
            <p className="mb-3 text-sm text-amber-50/80">
              Butonul fuge de cursor de {FLEE_COUNT} ori. După captură, toate regulile
              trebuie să rămână verzi {HOLD_MS / 1000} secunde fără nicio modificare.
              Pomparea reactorului resetează hold-ul, deci stabilizează presiunea înainte.
            </p>
            <div
              ref={arenaRef}
              className="relative h-40 overflow-hidden rounded-xl border border-amber-200/20 bg-black/40"
            >
              <button
                type="button"
                onPointerEnter={handleUnlockPointer}
                onClick={(event) => {
                  if (handleUnlockPointer(event)) return
                  onUnlock()
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border border-emerald-300/50 bg-emerald-400/20 px-4 py-2 font-display text-sm tracking-[0.16em] text-emerald-50 shadow-[0_0_18px_rgba(57,255,156,0.25)]"
                style={{ left: `${buttonPos.x}%`, top: `${buttonPos.y}%` }}
              >
                DEBLOCHEAZĂ SEIFUL
              </button>
            </div>
            <div className="mt-3">
              <div className="mb-1 flex justify-between font-mono-tech text-xs text-emerald-100/70">
                <span>CAPTURĂRI EVITATE: {state.fleeCount}/{FLEE_COUNT}</span>
                <span>HOLD: {(state.stableMs / 1000).toFixed(1)}s / 3.0s</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-black/50">
                <div
                  className={`hold-fill h-full ${coreStable && caught ? 'bg-emerald-400' : 'bg-red-400'}`}
                  style={{ width: `${caught ? holdPct : 0}%` }}
                />
              </div>
              {caught && !holdReady && (
                <p className="mt-2 text-sm text-amber-100/80">
                  Menține sistemele stabile. Orice tastă, slider sau pompă repornește cronometrul.
                </p>
              )}
              {caught && holdReady && coreStable && (
                <p className="mt-2 text-sm text-emerald-200">
                  Sisteme stabile. Apasă butonul pentru deblocare.
                </p>
              )}
            </div>
          </section>
        )}
      </div>
    </section>
  )
}
