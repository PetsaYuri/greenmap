import type { ScenarioCalculation } from '@/shared/interfaces/scenario-calculation.interface'
import type { ScenarioPlantingDraft } from './scenario-planting-draft.interface'

export interface ScenarioCalculationOutcome {
  plantings: ScenarioPlantingDraft[]
  calculation: ScenarioCalculation | null
  error: unknown
}
