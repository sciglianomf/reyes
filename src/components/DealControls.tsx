import { useGameStore } from '@/game/store'

export function DealControls() {
  const dealSpeed = useGameStore((s) => s.dealSpeed)
  const setDealSpeed = useGameStore((s) => s.setDealSpeed)
  const dealNext = useGameStore((s) => s.dealNext)
  const kingsFound = useGameStore((s) => s.kingsFound)
  const kingsNeeded = useGameStore((s) => s.kingsNeeded)

  return (
    <div className="flex flex-col items-center gap-3 mt-6">
      <span className="text-sm text-ink/70 font-body">
        Reyes salidos: {kingsFound} / {kingsNeeded}
      </span>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setDealSpeed(dealSpeed === 'auto' ? 'manual' : 'auto')}
          className="min-h-11 px-4 rounded-full border border-gold/50 text-ink/90 text-sm font-body active:scale-95 transition"
        >
          Modo: {dealSpeed === 'auto' ? 'Automático' : 'Manual'}
        </button>

        {dealSpeed === 'manual' && (
          <button
            type="button"
            onClick={dealNext}
            className="min-h-11 px-6 rounded-full bg-gold text-felt-dark font-body font-semibold shadow-lg active:scale-95 transition"
          >
            Repartir carta
          </button>
        )}
      </div>
    </div>
  )
}
