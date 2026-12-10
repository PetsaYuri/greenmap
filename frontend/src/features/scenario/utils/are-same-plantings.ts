import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

export function areSamePlantings(
  first: ScenarioPlantingDraft[],
  second: ScenarioPlantingDraft[],
): boolean {
  return JSON.stringify(first) === JSON.stringify(second)
}
