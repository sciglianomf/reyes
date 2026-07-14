import { Card } from './Card'

interface DeckProps {
  remaining: number
}

export function Deck({ remaining }: DeckProps) {
  const stack = Math.min(remaining, 5)

  return (
    <div className="relative flex flex-col items-center gap-2">
      <div className="relative w-16 h-24">
        {Array.from({ length: stack }).map((_, i) => (
          <Card
            key={i}
            faceUp={false}
            size="md"
            className="absolute top-0 left-0"
            style={{ transform: `translate(${i * 1.5}px, ${-i * 1.5}px)` }}
          />
        ))}
        {remaining === 0 && (
          <div className="w-16 h-24 rounded-lg border-2 border-dashed border-gold/40" />
        )}
      </div>
      <span className="text-xs font-body text-ink/70 bg-black/30 px-2 py-0.5 rounded-full">
        {remaining} en el mazo
      </span>
    </div>
  )
}
