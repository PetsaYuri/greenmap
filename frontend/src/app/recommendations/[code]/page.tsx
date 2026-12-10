import { RecommendationOpening } from '@/features/scenario/components/recommendation-opening'

export default async function RecommendationPage({
  params,
}: PageProps<'/recommendations/[code]'>) {
  const { code } = await params

  return (
    <main className="min-h-full bg-zinc-100 p-4">
      <RecommendationOpening publicCode={code} />
    </main>
  )
}
