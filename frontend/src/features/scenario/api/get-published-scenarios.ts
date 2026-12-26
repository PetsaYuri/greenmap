import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import type { ScenarioListItem } from '@/shared/interfaces/scenario-list-item.interface'
import { fetchData } from '@/utils/api/fetch-data'

const SCENARIOS_PATH = process.env.NEXT_PUBLIC_API_SCENARIOS_PATH!
const SCENARIOS_PAGE_SIZE = Number(
  process.env.NEXT_PUBLIC_API_SCENARIOS_PAGE_SIZE,
)

export function getPublishedScenarios(
  page: number,
): Promise<AppResponseBody<ScenarioListItem[]>> {
  return fetchData<ScenarioListItem[]>(`${SCENARIOS_PATH}/published`, {
    page,
    size: SCENARIOS_PAGE_SIZE,
  })
}
