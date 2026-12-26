import type { Feature, MultiPolygon, Polygon } from 'geojson'
import type { ScenarioPlanting } from '@/shared/interfaces/scenario-planting.interface'
import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'

export interface PlantingItemProps {
  planting: ScenarioPlantingDraft
  plantableGeometry: Feature<Polygon | MultiPolygon> | null
  plantableAreaSquareMeters: number | null
  isAreaPending: boolean
  number: number
  isSelected: boolean
  isOverlapping: boolean
  isReadOnly: boolean
  onSelect: () => void
  onUpdate: (changes: Partial<ScenarioPlanting>) => void
  onRemove: () => void
}
