import { AnimatePresence, motion } from 'framer-motion'
import type { Player } from '@/game/types'
import { Card } from './Card'
import type { SeatPosition } from './seatPosition'

interface PlayerSeatProps {
  player: Player
  position: SeatPosition
  isCurrentTurn: boolean
}

export function PlayerSeat({ player, position, isCurrentTurn }: PlayerSeatProps) {
  return (
    <div
      className="absolute flex flex-col items-center gap-1 -translate-x-1/2 -translate-y-1/2 w-24 sm:w-28"
      style={{ top: position.top, left: position.left }}
    >
      <div
        className={`px-2 py-0.5 rounded-full text-xs sm:text-sm font-body font-semibold truncate max-w-full bg-black/40 border ${
          player.hasKing ? 'border-gold text-gold' : isCurrentTurn ? 'border-ink text-ink' : 'border-transparent text-ink/80'
        }`}
      >
        {player.hasKing && '👑 '}
        {player.name}
      </div>

      <div className="relative h-14 w-20 flex justify-center">
        <AnimatePresence>
          {player.receivedCards.map((card, i) => (
            <motion.div
              key={card.id}
              className="absolute"
              initial={{ opacity: 0, scale: 0.4, y: -20 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: (i - (player.receivedCards.length - 1) / 2) * 10,
                rotate: (i - (player.receivedCards.length - 1) / 2) * 6,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              style={{ zIndex: i }}
            >
              <Card card={card} faceUp size="sm" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
