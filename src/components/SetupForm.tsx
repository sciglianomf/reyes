import { useState } from 'react'
import { useGameStore } from '@/game/store'
import type { GameMode } from '@/game/types'

const SEAT_COUNT: Record<GameMode, number> = { '4p': 4, '6p': 6 }

export function SetupForm() {
  const startGame = useGameStore((s) => s.startGame)
  const [mode, setMode] = useState<GameMode>('4p')
  const [names, setNames] = useState<string[]>(Array(4).fill(''))

  function handleModeChange(nextMode: GameMode) {
    setMode(nextMode)
    setNames((prev) => {
      const count = SEAT_COUNT[nextMode]
      const next = prev.slice(0, count)
      while (next.length < count) next.push('')
      return next
    })
  }

  function handleNameChange(index: number, value: string) {
    setNames((prev) => prev.map((n, i) => (i === index ? value : n)))
  }

  const allFilled = names.every((n) => n.trim().length > 0)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!allFilled) return
    startGame(names.map((n) => n.trim()), mode)
  }

  return (
    <div
      className="min-h-svh w-full flex items-center justify-center px-4 py-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${import.meta.env.BASE_URL}assets/hero-background.jpg)` }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-black/55 backdrop-blur-sm rounded-2xl border border-gold/40 p-6 sm:p-8 shadow-2xl"
      >
        <h1 className="font-heading text-3xl sm:text-4xl text-gold text-center mb-1">Tirar Reyes</h1>
        <p className="text-center text-ink/70 text-sm mb-6">Armá las parejas para el Truco</p>

        <div className="flex gap-2 mb-6">
          {(['4p', '6p'] as GameMode[]).map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => handleModeChange(m)}
              className={`flex-1 min-h-11 rounded-full font-body font-semibold border transition ${
                mode === m
                  ? 'bg-gold text-felt-dark border-gold'
                  : 'bg-transparent text-ink border-ink/30'
              }`}
            >
              {m === '4p' ? '4 jugadores' : '6 jugadores'}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 mb-6">
          {names.map((name, i) => (
            <input
              key={i}
              type="text"
              inputMode="text"
              placeholder={`Jugador ${i + 1} (asiento ${i + 1})`}
              value={name}
              onChange={(e) => handleNameChange(i, e.target.value)}
              className="min-h-11 rounded-lg bg-white/95 text-felt-dark placeholder:text-felt-dark/40 px-4 font-body outline-none focus:ring-2 focus:ring-gold"
              maxLength={20}
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={!allFilled}
          className="w-full min-h-12 rounded-full bg-gold text-felt-dark font-body font-bold text-lg shadow-lg disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition"
        >
          Empezar a repartir
        </button>

        <p className="text-center text-ink/50 text-xs mt-4">
          Ingresá los nombres en el orden en que están sentados alrededor de la mesa.
        </p>
      </form>
    </div>
  )
}
