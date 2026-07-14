import { describe, expect, it } from 'vitest'
import { createShuffledDeck } from './deck'
import { computeTeams, dealNextCard } from './dealLogic'
import type { GameState, Player } from './types'

function makePlayers(count: number): Player[] {
  return Array.from({ length: count }, (_, seatIndex) => ({
    id: `player-${seatIndex}`,
    name: `Jugador ${seatIndex}`,
    seatIndex,
    receivedCards: [],
    hasKing: false,
    kingCard: null,
  }))
}

function makeState(playerCount: number, kingsNeeded: number): GameState {
  return {
    mode: playerCount === 4 ? '4p' : '6p',
    players: makePlayers(playerCount),
    deck: createShuffledDeck(),
    dealtCount: 0,
    currentTurnSeatIndex: 0,
    kingsFound: 0,
    kingsNeeded,
    phase: 'dealing',
    dealSpeed: 'manual',
    lastDealtCard: null,
    lastDealtToSeat: null,
  }
}

function dealUntilFinished(state: GameState): GameState {
  let current = state
  let guard = 0
  while (current.phase === 'dealing' && guard < 200) {
    current = dealNextCard(current)
    guard++
  }
  return current
}

describe('dealNextCard', () => {
  it('para el reparto exactamente al llegar a los reyes necesarios (4 jugadores)', () => {
    const finalState = dealUntilFinished(makeState(4, 2))
    expect(finalState.phase).toBe('finished')
    expect(finalState.kingsFound).toBe(2)
    expect(finalState.players.filter((p) => p.hasKing)).toHaveLength(2)
  })

  it('para el reparto exactamente al llegar a los reyes necesarios (6 jugadores)', () => {
    const finalState = dealUntilFinished(makeState(6, 3))
    expect(finalState.phase).toBe('finished')
    expect(finalState.kingsFound).toBe(3)
    expect(finalState.players.filter((p) => p.hasKing)).toHaveLength(3)
  })

  it('un jugador marcado con Rey deja de recibir cartas', () => {
    const finalState = dealUntilFinished(makeState(4, 2))
    const kingedPlayers = finalState.players.filter((p) => p.hasKing)
    for (const player of kingedPlayers) {
      const lastCard = player.receivedCards[player.receivedCards.length - 1]
      expect(lastCard.isKing).toBe(true)
    }
  })

  it('reparte en sentido horario', () => {
    let state = makeState(4, 2)
    // Forzamos que las primeras 4 cartas no sean reyes para observar el orden puro
    state = { ...state, deck: state.deck.filter((c) => !c.isKing).concat(state.deck.filter((c) => c.isKing)) }
    const dealtOrder: number[] = []
    for (let i = 0; i < 4; i++) {
      state = dealNextCard(state)
      dealtOrder.push(state.lastDealtToSeat!)
    }
    expect(dealtOrder).toEqual([0, 1, 2, 3])
  })
})

describe('computeTeams', () => {
  it('forma parejas de 2 (4 jugadores)', () => {
    const finalState = dealUntilFinished(makeState(4, 2))
    const teams = computeTeams(finalState.players)
    expect(teams).toHaveLength(2)
    for (const team of teams) expect(team.members).toHaveLength(2)
  })

  it('forma parejas de 2, nunca un equipo desparejo (6 jugadores, 100 partidas al azar)', () => {
    for (let i = 0; i < 100; i++) {
      const finalState = dealUntilFinished(makeState(6, 3))
      const teams = computeTeams(finalState.players)
      expect(teams).toHaveLength(3)
      for (const team of teams) expect(team.members).toHaveLength(2)

      // cada jugador aparece en exactamente un equipo
      const allMembers = teams.flatMap((t) => t.members.map((m) => m.id))
      expect(new Set(allMembers).size).toBe(6)
    }
  })

  it('forma parejas de 2, nunca un equipo desparejo (4 jugadores, 100 partidas al azar)', () => {
    for (let i = 0; i < 100; i++) {
      const finalState = dealUntilFinished(makeState(4, 2))
      const teams = computeTeams(finalState.players)
      expect(teams).toHaveLength(2)
      for (const team of teams) expect(team.members).toHaveLength(2)

      const allMembers = teams.flatMap((t) => t.members.map((m) => m.id))
      expect(new Set(allMembers).size).toBe(4)
    }
  })
})
