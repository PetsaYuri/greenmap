import { ScenarioComparison } from '@/features/scenario/components/scenario-comparison'

export default async function ScenarioComparisonPage({
  searchParams,
}: PageProps<'/scenarios/compare'>) {
  const { first, second } = await searchParams

  return (
    <main className="min-h-full bg-zinc-100 p-4">
      <ScenarioComparison firstId={Number(first)} secondId={Number(second)} />
    </main>
  )
}
