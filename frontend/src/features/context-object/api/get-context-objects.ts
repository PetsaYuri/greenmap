import type { Feature, MultiPolygon } from 'geojson'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'
import { loadAllFeatures } from '@/utils/api/load-all-features'

const CONTEXT_OBJECTS_PATH = process.env.NEXT_PUBLIC_API_CONTEXT_OBJECTS_PATH!

export function getContextObjects(
  cityId: number,
): Promise<Feature<MultiPolygon, ContextObjectProperties>[]> {
  return loadAllFeatures<ContextObjectProperties>(CONTEXT_OBJECTS_PATH, cityId)
}
