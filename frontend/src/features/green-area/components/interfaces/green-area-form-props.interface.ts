import type { Feature, MultiPolygon, Polygon } from 'geojson'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'

export interface GreenAreaFormProps {
  greenArea: GreenAreaProperties | null
  geometry: Polygon | null
  onSaved: (greenArea: Feature<MultiPolygon, GreenAreaProperties>) => void
  onCancel: () => void
}
