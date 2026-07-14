import type { GameState, Player, Team } from './types'

/** Busca, en sentido horario desde `fromSeatIndex` (inclusive), el próximo asiento sin Rey. */
function findNextEligibleSeat(players: Player[], fromSeatIndex: number): number | null {
  const total = players.length
  for (let step = 0; step < total; step++) {
    const seatIndex = (fromSeatIndex + step) % total
    const player = players.find((p) => p.seatIndex === seatIndex)
    if (player && !player.hasKing) return seatIndex
  }
  return null
}

/** Reparte una carta al próximo jugador elegible. Función pura: no muta `state`. */
export function dealNextCard(state: GameState): GameState {
  if (state.phase !== 'dealing' || state.deck.length === 0) return state

  const targetSeat = findNextEligibleSeat(state.players, state.currentTurnSeatIndex)
  if (targetSeat === null) return { ...state, phase: 'finished' }

  const [card, ...restDeck] = state.deck
  const kingsFound = state.kingsFound + (card.isKing ? 1 : 0)

  const players = state.players.map((player) => {
    if (player.seatIndex !== targetSeat) return player
    return {
      ...player,
      receivedCards: [...player.receivedCards, card],
      hasKing: card.isKing ? true : player.hasKing,
      kingCard: card.isKing ? card : player.kingCard,
    }
  })

  const phase = kingsFound >= state.kingsNeeded ? 'finished' : 'dealing'
  const nextTurnSeatIndex = (targetSeat + 1) % state.players.length

  return {
    ...state,
    deck: restDeck,
    dealtCount: state.dealtCount + 1,
    players,
    kingsFound,
    phase,
    currentTurnSeatIndex: nextTurnSeatIndex,
    lastDealtCard: card,
    lastDealtToSeat: targetSeat,
  }
}

/** Agrupa jugadores en equipos: cada jugador sin Rey se une al próximo Rey en sentido horario. */
export function computeTeams(players: Player[]): Team[] {
  const kingPlayers = players.filter((p) => p.hasKing).sort((a, b) => a.seatIndex - b.seatIndex)
  const total = players.length

  const teams: Team[] = kingPlayers.map((kingPlayer) => ({ kingPlayer, members: [kingPlayer] }))

  const nonKingPlayers = players.filter((p) => !p.hasKing)
  for (const player of nonKingPlayers) {
    for (let step = 1; step <= total; step++) {
      const seatIndex = (player.seatIndex + step) % total
      const captain = kingPlayers.find((k) => k.seatIndex === seatIndex)
      if (captain) {
        const team = teams.find((t) => t.kingPlayer.id === captain.id)!
        team.members.push(player)
        break
      }
    }
  }

  return teams
}
