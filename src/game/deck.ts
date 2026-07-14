import { CARD_NUMBERS, SUITS, type Card } from './types'

export function createShuffledDeck(): Card[] {
  const deck: Card[] = []

  for (const suit of SUITS) {
    for (const number of CARD_NUMBERS) {
      deck.push({
        id: `${suit}-${number}`,
        suit,
        number,
        isKing: number === 12,
      })
    }
  }

  return shuffle(deck)
}

// Fisher-Yates
function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
