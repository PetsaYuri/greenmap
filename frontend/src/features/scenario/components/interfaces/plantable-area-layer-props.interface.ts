import type { Feature, MultiPolygon, Polygon } from 'geojson'

export interface PlantableAreaLayerProps {
  plantableGeometries: Map<string, Feature<Polygon | MultiPolygon> | null>
  overlappingPlantingIds: Set<string>
}
