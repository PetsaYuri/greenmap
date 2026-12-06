import type { Feature, MultiPolygon } from 'geojson'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'

export interface GreenAreaLayerProps {
  greenAreas: Feature<MultiPolygon, GreenAreaProperties>[]
}
