import { bbox } from '@turf/bbox'
import { difference } from '@turf/difference'
import { featureCollection, polygon } from '@turf/helpers'
import type { BBox, Feature, MultiPolygon, Polygon } from 'geojson'
import type { UnplantableArea } from '../interfaces/unplantable-area.interface'

function areBoxesIntersecting(first: BBox, second: BBox): boolean {
  return (
    first[0] <= second[2] &&
    second[0] <= first[2] &&
    first[1] <= second[3] &&
    second[1] <= first[3]
  )
}

export function getPlantableGeometry(
  geometry: Polygon,
  unplantableAreas: UnplantableArea[],
): Feature<Polygon | MultiPolygon> | null {
  const planting = polygon(geometry.coordinates)
  const plantingBox = bbox(planting)
  const coveringAreas = unplantableAreas
    .filter(({ bbox: areaBox }) => areBoxesIntersecting(plantingBox, areaBox))
    .map(({ feature }) => feature)

  if (coveringAreas.length === 0) {
    return planting
  }

  return difference(
    featureCollection<Polygon | MultiPolygon>([planting, ...coveringAreas]),
  )
}
