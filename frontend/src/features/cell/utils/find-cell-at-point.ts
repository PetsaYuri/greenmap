import booleanPointInPolygon from '@turf/boolean-point-in-polygon'
import type { Feature, MultiPolygon } from 'geojson'
import type { LatLng } from 'leaflet'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'

export function findCellAtPoint(
  cells: Feature<MultiPolygon, CellProperties>[],
  { lat, lng }: LatLng,
): Feature<MultiPolygon, CellProperties> | null {
  return cells.find((cell) => booleanPointInPolygon([lng, lat], cell)) ?? null
}
