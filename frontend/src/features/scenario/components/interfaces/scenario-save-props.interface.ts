import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'

export interface ScenarioSaveProps {
  plantings: ScenarioPlantingDraft[]
  canSave: boolean
}
