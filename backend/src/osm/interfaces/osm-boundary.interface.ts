import type { MultiPolygon } from 'geojson'

export interface OsmBoundary {
  name: string
  geometry: MultiPolygon
}
