import type { GameState } from '@/game/types'
import { Deck } from './Deck'
import { PlayerSeat } from './PlayerSeat'
import { getSeatPosition } from './seatPosition'

interface TableProps {
  state: GameState
}

export function Table({ state }: TableProps) {
  const total = state.players.length

  return (
    <div
      className="relative w-full aspect-square max-w-[min(92vw,640px)] mx-auto rounded-full shadow-2xl border-8 border-wood bg-felt"
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}assets/table-texture.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <Deck remaining={state.deck.length} />
      </div>

      {state.players.map((player) => (
        <PlayerSeat
          key={player.id}
          player={player}
          position={getSeatPosition(player.seatIndex, total)}
          isCurrentTurn={player.seatIndex === state.currentTurnSeatIndex}
        />
      ))}
    </div>
  )
}
