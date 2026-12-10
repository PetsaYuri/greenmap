import type { CreateScenarioRequest } from '@/shared/interfaces/create-scenario-request.interface'
import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { postData } from '@/utils/api/post-data'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

const SCENARIOS_PATH = process.env.NEXT_PUBLIC_API_SCENARIOS_PATH!

export async function saveScenario(
  name: string,
  plantings: ScenarioPlantingDraft[],
): Promise<Scenario> {
  const request: CreateScenarioRequest = {
    name,
    plantings: plantings.map(({ geometry, type, crown_share, age }) => ({
      geometry,
      type,
      crown_share,
      age,
    })),
  }

  const { data } = await postData<Scenario>(SCENARIOS_PATH, request)

  return data
}
