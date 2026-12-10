import type { Scenario } from '@/shared/interfaces/scenario.interface'
import type { OpenedScenario } from '../../interfaces/opened-scenario.interface'
import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'

export interface ScenarioSaveProps {
  plantings: ScenarioPlantingDraft[]
  canSave: boolean
  openedScenario: OpenedScenario | null
  currentBaselineId: number | null
  onSaved: (scenario: Scenario, savedPlantings: ScenarioPlantingDraft[]) => void
}
