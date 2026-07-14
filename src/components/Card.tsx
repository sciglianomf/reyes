import { motion } from 'framer-motion'
import type { Card as CardType } from '@/game/types'
import { SuitIcon } from './SuitIcon'

interface CardProps {
  card?: CardType
  faceUp: boolean
  size?: 'sm' | 'md' | 'lg'
  style?: React.CSSProperties
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<CardProps['size']>, string> = {
  sm: 'w-10 h-14 rounded-md border',
  md: 'w-16 h-24 rounded-lg border-2',
  lg: 'w-24 h-32 rounded-xl border-2',
}

const FACE_LABEL: Record<number, string> = {
  10: 'S',
  11: 'C',
  12: 'R',
}

export function Card({ card, faceUp, size = 'md', style, className = '' }: CardProps) {
  const sizeClass = SIZE_CLASSES[size]

  if (!faceUp) {
    return (
      <motion.div
        className={`${sizeClass} ${className} overflow-hidden border-gold shadow-lg bg-card-red`}
        style={style}
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/card-back.png`}
          alt=""
          className="w-full h-full object-cover"
          draggable={false}
        />
      </motion.div>
    )
  }

  if (!card) return null

  const label = FACE_LABEL[card.number] ?? String(card.number)

  return (
    <motion.div
      className={`${sizeClass} ${className} relative border-gold shadow-lg bg-surface text-card-red flex flex-col items-center justify-between p-1 select-none`}
      style={style}
    >
      <span className="font-heading font-bold leading-none text-[0.65em] self-start">{label}</span>
      <SuitIcon suit={card.suit} className="w-1/2 h-1/2" />
      <span className="font-heading font-bold leading-none text-[0.65em] self-end rotate-180">{label}</span>
      {card.isKing && (
        <span className="absolute top-0.5 right-0.5 text-[0.6em]" aria-hidden>
          👑
        </span>
      )}
    </motion.div>
  )
}
