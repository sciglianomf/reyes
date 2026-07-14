import { useEffect } from 'react'
import { useGameStore } from '@/game/store'

const DEAL_INTERVAL_MS = 900

/** En modo automático, reparte una carta cada DEAL_INTERVAL_MS mientras la fase sea 'dealing'. */
export function useDealAnimation() {
  const phase = useGameStore((s) => s.phase)
  const dealSpeed = useGameStore((s) => s.dealSpeed)
  const dealNext = useGameStore((s) => s.dealNext)

  useEffect(() => {
    if (phase !== 'dealing' || dealSpeed !== 'auto') return

    const id = setInterval(() => {
      dealNext()
    }, DEAL_INTERVAL_MS)

    return () => clearInterval(id)
  }, [phase, dealSpeed, dealNext])
}
