import type { Feature, MultiPolygon } from 'geojson'

export interface BuildingLayerProps {
  buildings: Feature<MultiPolygon>[]
}
