import { useEffect, useState } from 'react'
import ControlPanel from './components/ControlPanel'
import RulesPanel from './components/RulesPanel'
import VaultHeader from './components/VaultHeader'
import VictoryScreen from './components/VictoryScreen'
import { HIDDEN_ERROR_CODE, pressureInSafeZone, sampleHexFromElement } from './game/constants'
import { useVaultGame } from './hooks/useVaultGame'

export default function App() {
  const game = useVaultGame()
  const [pickerOn, setPickerOn] = useState(false)
  const [pickedHex, setPickedHex] = useState('')

  useEffect(() => {
    document.body.style.cursor = pickerOn ? 'crosshair' : ''
    if (!pickerOn) return undefined

    function onPick(event) {
      if (event.target.closest('[data-color-picker]')) return
      event.preventDefault()
      event.stopPropagation()
      const hex = sampleHexFromElement(event.target)
      if (hex) setPickedHex(hex)
      setPickerOn(false)
    }

    document.addEventListener('click', onPick, true)
    return () => {
      document.body.style.cursor = ''
      document.removeEventListener('click', onPick, true)
    }
  }, [pickerOn])

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-3 py-4 md:px-6 md:py-6">
      <VaultHeader
        elapsedMs={game.state.elapsedMs}
        timePenalty={game.state.reactorArmed && !pressureInSafeZone(game.state.pressure)}
        solvedCount={game.solvedCount}
        totalRules={game.totalRules}
        revealedCount={game.revealedCount}
        pickerOn={pickerOn}
        pickedHex={pickedHex}
        onTogglePicker={() => setPickerOn((value) => !value)}
        onReset={() => {
          setPickerOn(false)
          setPickedHex('')
          game.reset()
        }}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <ControlPanel
          state={game.state}
          revealedCount={game.revealedCount}
          coreStable={game.coreStable}
          switchIds={game.switchIds}
          onCode={game.setCode}
          onFrequency={game.setFrequency}
          onToggleSwitch={game.toggleSwitch}
          onColor={game.setColor}
          onPump={game.pump}
          onReorderKeys={game.reorderKeys}
          onFlee={game.registerFlee}
          onUnlock={game.tryUnlock}
        />
        <RulesPanel rules={game.sortedRules} />
      </div>

      <footer
        className="vault-footer mt-6 select-text px-2 py-3 text-center font-mono-tech text-xs tracking-[0.3em]"
        title={`cod eroare: ${HIDDEN_ERROR_CODE}`}
      >
        {HIDDEN_ERROR_CODE}
      </footer>

      {game.state.unlocked && (
        <VictoryScreen
          elapsedMs={game.state.elapsedMs}
          code={game.state.code}
          onReset={() => {
            setPickerOn(false)
            setPickedHex('')
            game.reset()
          }}
        />
      )}
    </div>
  )
}
