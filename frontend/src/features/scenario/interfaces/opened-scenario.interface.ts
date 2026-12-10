import type { ScenarioCalculation } from '@/shared/interfaces/scenario-calculation.interface'
import type { ScenarioPlantingDraft } from './scenario-planting-draft.interface'

export interface OpenedScenario {
  id: number
  ownerId: number | null
  name: string
  baselineVersionId: number
  savedPlantings: ScenarioPlantingDraft[]
  forecast: ScenarioCalculation
}
