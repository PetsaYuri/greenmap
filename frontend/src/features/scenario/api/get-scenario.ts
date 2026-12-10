import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { fetchData } from '@/utils/api/fetch-data'

const SCENARIOS_PATH = process.env.NEXT_PUBLIC_API_SCENARIOS_PATH!

export async function getScenario(id: number): Promise<Scenario> {
  const { data } = await fetchData<Scenario>(`${SCENARIOS_PATH}/${id}`)

  return data
}
