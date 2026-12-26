import type { Feature, MultiPolygon } from 'geojson'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'
import { fetchAllFeatures } from '@/utils/api/fetch-all-features'

const CONTEXT_OBJECTS_PATH = process.env.NEXT_PUBLIC_API_CONTEXT_OBJECTS_PATH!
const CONTEXT_OBJECTS_PAGE_SIZE = Number(
  process.env.NEXT_PUBLIC_API_CONTEXT_OBJECTS_PAGE_SIZE,
)

export function getContextObjects(
  cityId: number,
): Promise<Feature<MultiPolygon, ContextObjectProperties>[]> {
  return fetchAllFeatures<ContextObjectProperties>(
    CONTEXT_OBJECTS_PATH,
    CONTEXT_OBJECTS_PAGE_SIZE,
    { city_id: cityId },
  )
}
