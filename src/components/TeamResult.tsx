import { motion } from 'framer-motion'
import { computeTeams } from '@/game/dealLogic'
import { useGameStore } from '@/game/store'
import { Card } from './Card'

export function TeamResult() {
  const players = useGameStore((s) => s.players)
  const resetGame = useGameStore((s) => s.resetGame)
  const teams = computeTeams(players)

  return (
    <div className="min-h-svh w-full flex items-center justify-center px-4 py-10 bg-bg">
      <div className="w-full max-w-lg">
        <h1 className="font-heading text-3xl sm:text-4xl text-gold text-center mb-2">
          ¡Equipos listos!
        </h1>
        <p className="text-center text-ink/70 text-sm mb-8">Así quedaron conformadas las parejas</p>

        <div className="flex flex-col gap-4">
          {teams.map((team, i) => (
            <motion.div
              key={team.kingPlayer.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="rounded-2xl border border-gold/50 bg-felt/40 p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <Card card={team.kingPlayer.kingCard!} faceUp size="sm" />
                <div>
                  <div className="text-xs uppercase tracking-wide text-gold/80 font-body">
                    Equipo {i + 1}
                  </div>
                  <div className="font-heading text-xl text-ink">
                    {team.members.map((m) => m.name).join(' & ')}
                  </div>
                </div>
              </div>
              <p className="text-xs text-ink/60 font-body">
                Capitán: {team.kingPlayer.name} (Rey de {team.kingPlayer.kingCard?.suit})
              </p>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="w-full min-h-12 mt-8 rounded-full bg-gold text-felt-dark font-body font-bold text-lg shadow-lg active:scale-95 transition"
        >
          Jugar de nuevo
        </button>
      </div>
    </div>
  )
}
