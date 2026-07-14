import { describe, expect, it } from 'vitest'
import { createShuffledDeck } from './deck'

describe('createShuffledDeck', () => {
  it('genera 40 cartas únicas', () => {
    const deck = createShuffledDeck()
    expect(deck).toHaveLength(40)
    expect(new Set(deck.map((c) => c.id)).size).toBe(40)
  })

  it('tiene exactamente 4 reyes', () => {
    const deck = createShuffledDeck()
    expect(deck.filter((c) => c.isKing)).toHaveLength(4)
  })
})
