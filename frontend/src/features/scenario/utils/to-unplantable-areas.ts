import { bbox } from '@turf/bbox'
import type { Feature, MultiPolygon } from 'geojson'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'
import type { UnplantableArea } from '../interfaces/unplantable-area.interface'
import { isUnplantableContextObject } from './is-unplantable-context-object'

export function toUnplantableAreas(
  buildings: Feature<MultiPolygon>[],
  contextObjects: Feature<MultiPolygon, ContextObjectProperties>[],
): UnplantableArea[] {
  return [
    ...buildings,
    ...contextObjects.filter(({ properties }) =>
      isUnplantableContextObject(properties),
    ),
  ].map((feature) => ({ feature, bbox: bbox(feature) }))
}
