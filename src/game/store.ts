import { create } from 'zustand'
import { createShuffledDeck } from './deck'
import { dealNextCard } from './dealLogic'
import type { DealSpeed, GameMode, GameState, Player } from './types'

interface GameStore extends GameState {
  startGame: (names: string[], mode: GameMode) => void
  dealNext: () => void
  setDealSpeed: (speed: DealSpeed) => void
  resetGame: () => void
}

const KINGS_NEEDED: Record<GameMode, number> = { '4p': 2, '6p': 3 }

function initialState(): GameState {
  return {
    mode: '4p',
    players: [],
    deck: [],
    dealtCount: 0,
    currentTurnSeatIndex: 0,
    kingsFound: 0,
    kingsNeeded: KINGS_NEEDED['4p'],
    phase: 'setup',
    dealSpeed: 'auto',
    lastDealtCard: null,
    lastDealtToSeat: null,
  }
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState(),

  startGame: (names, mode) => {
    const players: Player[] = names.map((name, seatIndex) => ({
      id: `player-${seatIndex}`,
      name,
      seatIndex,
      receivedCards: [],
      hasKing: false,
      kingCard: null,
    }))

    set({
      ...initialState(),
      dealSpeed: get().dealSpeed,
      mode,
      players,
      deck: createShuffledDeck(),
      kingsNeeded: KINGS_NEEDED[mode],
      phase: 'dealing',
    })
  },

  dealNext: () => set((state) => dealNextCard(state)),

  setDealSpeed: (speed) => set({ dealSpeed: speed }),

  resetGame: () => set({ ...initialState(), dealSpeed: get().dealSpeed }),
}))
