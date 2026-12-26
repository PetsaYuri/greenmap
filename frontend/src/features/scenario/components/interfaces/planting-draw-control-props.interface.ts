import type { Polygon } from 'geojson'
import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'

export interface PlantingDrawControlProps {
  plantings: ScenarioPlantingDraft[]
  selectedPlantingId: string | null
  overlappingPlantingIds: Set<string>
  isReadOnly: boolean
  isDrawingGreenArea: boolean
  onPlantingCreate: (id: string, geometry: Polygon) => void
  onPlantingChange: (id: string, geometry: Polygon) => void
  onPlantingRemove: (id: string) => void
  onModeChange: (isActive: boolean) => void
  onGreenAreaDraw: (geometry: Polygon) => void
  onGreenAreaDrawStop: () => void
}
