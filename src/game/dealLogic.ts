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

/**
 * Arma las parejas: cada Rey se empareja con exactamente un compañero (el
 * jugador sin Rey más cercano en sentido horario que todavía no tenga pareja).
 * Como la cantidad de Reyes siempre es igual a la cantidad de jugadores sin
 * Rey, esto siempre da parejas de 2 — nunca un equipo de 3 y otro de 1.
 */
export function computeTeams(players: Player[]): Team[] {
  const kingPlayers = players.filter((p) => p.hasKing).sort((a, b) => a.seatIndex - b.seatIndex)
  const total = players.length
  const assigned = new Set<string>()

  const teams: Team[] = kingPlayers.map((kingPlayer) => {
    let partner: Player | null = null

    for (let step = 1; step <= total; step++) {
      const seatIndex = (kingPlayer.seatIndex + step) % total
      const candidate = players.find((p) => p.seatIndex === seatIndex)
      if (candidate && !candidate.hasKing && !assigned.has(candidate.id)) {
        partner = candidate
        break
      }
    }

    if (partner) assigned.add(partner.id)
    return { kingPlayer, members: partner ? [kingPlayer, partner] : [kingPlayer] }
  })

  return teams
}
