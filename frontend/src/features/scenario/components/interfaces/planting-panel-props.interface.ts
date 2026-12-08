import type { ScenarioPlanting } from '@/shared/interfaces/scenario-planting.interface'
import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'

export interface PlantingPanelProps {
  plantings: ScenarioPlantingDraft[]
  selectedPlantingId: string | null
  overlappingPlantingIds: Set<string>
  onPlantingSelect: (id: string | null) => void
  onPlantingUpdate: (id: string, changes: Partial<ScenarioPlanting>) => void
  onPlantingRemove: (id: string) => void
}
