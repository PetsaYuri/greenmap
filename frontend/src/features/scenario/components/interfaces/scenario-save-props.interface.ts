import type { Scenario } from '@/shared/interfaces/scenario.interface'
import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'

export interface ScenarioSaveProps {
  plantings: ScenarioPlantingDraft[]
  canSave: boolean
  onSaved: (scenario: Scenario, savedPlantings: ScenarioPlantingDraft[]) => void
}
