import { DealControls } from '@/components/DealControls'
import { SetupForm } from '@/components/SetupForm'
import { Table } from '@/components/Table'
import { TeamResult } from '@/components/TeamResult'
import { useGameStore } from '@/game/store'
import { useDealAnimation } from '@/hooks/useDealAnimation'

function App() {
  const phase = useGameStore((s) => s.phase)
  const state = useGameStore((s) => s)

  useDealAnimation()

  if (phase === 'setup') return <SetupForm />
  if (phase === 'finished') return <TeamResult />

  return (
    <div className="min-h-svh w-full flex flex-col items-center justify-center px-4 py-8 bg-bg gap-2">
      <Table state={state} />
      <DealControls />
    </div>
  )
}

export default App
