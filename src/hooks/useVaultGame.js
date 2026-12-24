import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  FLEE_COUNT,
  FREQUENCY_HOLD_MS,
  FREQUENCY_MULTIPLIER,
  HOLD_MS,
  SWITCH_IDS,
  SWITCH_LINKS,
  TIME_PENALTY_MULTIPLIER,
  codeLength,
  createInitialState,
  pressureInSafeZone,
} from '../game/constants'
import {
  REACTOR_RULE_ID,
  RULES,
  UNLOCK_RULE_ID,
  evaluateRules,
  nextRevealCount,
} from '../game/rules'

const PRESSURE_DECAY_PER_SEC = 2.2
const PUMP_AMOUNT = 16

function applyProgress(next) {
  const revealedCount = nextRevealCount(next, next.revealedCount ?? 1)
  let result = { ...next, revealedCount }
  if (revealedCount >= REACTOR_RULE_ID && !result.reactorArmed) {
    result = { ...result, reactorArmed: true, pressure: 62 }
  }
  return result
}

export function useVaultGame() {
  const [state, setState] = useState(() => ({
    ...createInitialState(),
    revealedCount: 1,
  }))
  const lastActionAt = useRef(0)
  const lastTickAt = useRef(0)
  const tickGen = useRef(0)

  const commit = useCallback((updater, { silent = false } = {}) => {
    if (!silent) lastActionAt.current = Date.now()

    setState((prev) => {
      const raw = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
      const stamped = silent
        ? raw
        : {
            ...raw,
            startedAt: raw.startedAt ?? prev.startedAt ?? Date.now(),
            stableMs: 0,
          }
      return applyProgress(stamped)
    })
  }, [])

  const setCode = useCallback((code) => commit({ code }), [commit])
  const setFrequency = useCallback(
    (frequency) => commit({ frequency: Number(frequency), frequencyHoldMs: 0 }),
    [commit],
  )
  const toggleSwitch = useCallback(
    (id) => {
      commit((prev) => {
        const switches = { ...prev.switches }
        for (const linked of SWITCH_LINKS[id] ?? []) {
          switches[linked] = !switches[linked]
        }
        return { ...prev, switches }
      })
    },
    [commit],
  )
  const setColor = useCallback((color) => commit({ color }), [commit])
  const pump = useCallback(() => {
    commit((prev) => ({
      ...prev,
      pressure: Math.min(100, prev.pressure + PUMP_AMOUNT),
    }))
  }, [commit])
  const reorderKeys = useCallback(
    (from, to) => {
      if (from === to) return
      commit((prev) => {
        const keys = [...prev.keys]
        const [moved] = keys.splice(from, 1)
        keys.splice(to, 0, moved)
        return { ...prev, keys }
      })
    },
    [commit],
  )
  const registerFlee = useCallback(() => {
    commit((prev) => ({
      ...prev,
      fleeCount: Math.min(FLEE_COUNT, prev.fleeCount + 1),
    }))
  }, [commit])

  const tryUnlock = useCallback(() => {
    setState((prev) => {
      const evaluated = evaluateRules(prev, RULES.length - 1)
      const coreOk = evaluated.every((rule) => rule.ok)
      const caught = prev.fleeCount >= FLEE_COUNT
      const held = prev.stableMs >= HOLD_MS
      if (coreOk && caught && held) {
        return applyProgress({
          ...prev,
          unlocked: true,
          elapsedMs: prev.elapsedMs,
        })
      }
      lastActionAt.current = Date.now()
      return { ...prev, stableMs: 0 }
    })
  }, [])

  const reset = useCallback(() => {
    lastActionAt.current = 0
    lastTickAt.current = 0
    setState({
      ...createInitialState(),
      revealedCount: 1,
    })
  }, [])

  useEffect(() => {
    const generation = ++tickGen.current
    const tick = window.setInterval(() => {
      if (generation !== tickGen.current) return

      const now = Date.now()
      const deltaMs = lastTickAt.current ? now - lastTickAt.current : 100
      lastTickAt.current = now
      setState((prev) => {
        if (prev.unlocked) return prev

        let pressure = prev.pressure
        if (prev.reactorArmed) {
          pressure = Math.max(0, prev.pressure - PRESSURE_DECAY_PER_SEC * 0.1)
        }
        const outsideSafeZone = prev.reactorArmed && !pressureInSafeZone(pressure)
        const elapsedMs = prev.startedAt
          ? prev.elapsedMs + deltaMs * (outsideSafeZone ? TIME_PENALTY_MULTIPLIER : 1)
          : 0

        const onTarget =
          codeLength(prev.code) > 0 &&
          prev.frequency === codeLength(prev.code) * FREQUENCY_MULTIPLIER
        const frequencyHoldMs = onTarget
          ? Math.min(FREQUENCY_HOLD_MS, prev.frequencyHoldMs + 100)
          : 0

        const snapshot = { ...prev, pressure, elapsedMs, frequencyHoldMs }
        const coreRules = evaluateRules(snapshot, RULES.length - 1)
        const coreOk = coreRules.every((rule) => rule.ok)
        const finaleReady =
          snapshot.revealedCount >= RULES.length && prev.fleeCount >= FLEE_COUNT
        const idleFor = lastActionAt.current ? now - lastActionAt.current : 0
        const stableMs = coreOk && finaleReady ? Math.min(HOLD_MS, idleFor) : 0
        return applyProgress({ ...snapshot, stableMs })
      })
    }, 100)

    return () => {
      tickGen.current += 1
      window.clearInterval(tick)
    }
  }, [])

  const evaluated = useMemo(
    () => evaluateRules(state, state.revealedCount),
    [state],
  )

  const sortedRules = useMemo(() => {
    return [...evaluated].sort((a, b) => {
      if (a.ok === b.ok) return a.id - b.id
      return a.ok ? 1 : -1
    })
  }, [evaluated])

  const solvedCount = evaluated.filter((rule) => rule.ok).length
  const coreStable =
    state.revealedCount >= RULES.length &&
    evaluated.filter((rule) => rule.id < UNLOCK_RULE_ID).every((rule) => rule.ok)

  return {
    state,
    revealedCount: state.revealedCount,
    totalRules: RULES.length,
    evaluated,
    sortedRules,
    solvedCount,
    coreStable,
    switchIds: SWITCH_IDS,
    setCode,
    setFrequency,
    toggleSwitch,
    setColor,
    pump,
    reorderKeys,
    registerFlee,
    tryUnlock,
    reset,
  }
}
