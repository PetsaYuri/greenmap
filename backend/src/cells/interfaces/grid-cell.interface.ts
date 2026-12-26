import type { MultiPolygon, Polygon } from 'geojson'

export interface GridCell {
  lowerLeftX: number
  lowerLeftY: number
  cellBoundary: Polygon
  areaBoundary: MultiPolygon
}
