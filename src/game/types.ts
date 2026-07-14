export type Suit = 'oro' | 'copa' | 'espada' | 'basto'

// Baraja española de 40 cartas: 1-7, 10 (sota), 11 (caballo), 12 (rey)
export const CARD_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12] as const
export const SUITS: Suit[] = ['oro', 'copa', 'espada', 'basto']

export interface Card {
  id: string
  suit: Suit
  number: (typeof CARD_NUMBERS)[number]
  isKing: boolean
}

export interface Player {
  id: string
  name: string
  seatIndex: number
  receivedCards: Card[]
  hasKing: boolean
  kingCard: Card | null
}

export type GameMode = '4p' | '6p'
export type GamePhase = 'setup' | 'dealing' | 'finished'
export type DealSpeed = 'auto' | 'manual'

export interface GameState {
  mode: GameMode
  players: Player[]
  deck: Card[]
  dealtCount: number
  currentTurnSeatIndex: number
  kingsFound: number
  kingsNeeded: number
  phase: GamePhase
  dealSpeed: DealSpeed
  lastDealtCard: Card | null
  lastDealtToSeat: number | null
}

export interface Team {
  kingPlayer: Player
  members: Player[]
}
