import type { Scenario } from '@/shared/interfaces/scenario.interface'
import type { OpenedScenario } from '../interfaces/opened-scenario.interface'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

export function toOpenedScenario(
  { id, name, baseline_version_id, forecast }: Scenario,
  savedPlantings: ScenarioPlantingDraft[],
  ownerId: number | null,
): OpenedScenario {
  return {
    id,
    ownerId,
    name,
    baselineVersionId: baseline_version_id,
    savedPlantings,
    forecast,
  }
}
