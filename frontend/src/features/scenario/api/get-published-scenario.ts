import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { fetchData } from '@/utils/api/fetch-data'

const SCENARIOS_PATH = process.env.NEXT_PUBLIC_API_SCENARIOS_PATH!

export async function getPublishedScenario(
  publicCode: string,
): Promise<Scenario> {
  const { data } = await fetchData<Scenario>(
    `${SCENARIOS_PATH}/published/${encodeURIComponent(publicCode)}`,
  )

  return data
}
