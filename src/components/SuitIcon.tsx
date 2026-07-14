import type { Suit } from '@/game/types'

interface SuitIconProps {
  suit: Suit
  className?: string
}

const SUIT_COLORS: Record<Suit, string> = {
  oro: '#c9962e',
  copa: '#8b1e2f',
  espada: '#3b5a6b',
  basto: '#4a3420',
}

// Íconos simplificados de los 4 palos de la baraja española.
export function SuitIcon({ suit, className }: SuitIconProps) {
  const color = SUIT_COLORS[suit]

  switch (suit) {
    case 'oro':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="9" fill={color} stroke="#8a6a1f" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="4.5" fill="none" stroke="#f5e6b8" strokeWidth="1.2" />
        </svg>
      )
    case 'copa':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M6 4h12l-1 6a5 5 0 0 1-10 0L6 4Z"
            fill={color}
            stroke="#5c1420"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path d="M12 15v4M8.5 20.5h7" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'espada':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2 15 6.5 12.9 8.4 20 16l-2 2-7-7.2-2 1.7L5 8.5 12 2Z"
            fill={color}
            stroke="#22343d"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <path d="M4 20 8 15.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'basto':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M9 3c2 0 3 1.4 3 3s-1 3.6-3 5.6C5.6 15 4 18 4 20.5"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M15 3c-2 0-3 1.4-3 3s1 3.6 3 5.6c3.4 3.4 5 6.4 5 8.9"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )
  }
}
