import type { ScenarioPlanting } from '@/shared/interfaces/scenario-planting.interface'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

export function toScenarioPlantings(
  plantings: ScenarioPlantingDraft[],
): ScenarioPlanting[] {
  return plantings.map(({ geometry, type, crown_share, age }) => ({
    geometry,
    type,
    crown_share,
    age,
  }))
}
