import type { ScenarioCalculation } from '@/shared/interfaces/scenario-calculation.interface'
import type { ScenarioCalculationRequest } from '@/shared/interfaces/scenario-calculation-request.interface'
import { postData } from '@/utils/api/post-data'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

const SCENARIO_CALCULATION_PATH =
  process.env.NEXT_PUBLIC_API_SCENARIO_CALCULATION_PATH!

export async function calculateScenario(
  plantings: ScenarioPlantingDraft[],
): Promise<ScenarioCalculation> {
  const request: ScenarioCalculationRequest = {
    plantings: plantings.map(({ geometry, type, crown_share, age }) => ({
      geometry,
      type,
      crown_share,
      age,
    })),
  }

  const { data } = await postData<ScenarioCalculation>(
    SCENARIO_CALCULATION_PATH,
    request,
  )

  return data
}
