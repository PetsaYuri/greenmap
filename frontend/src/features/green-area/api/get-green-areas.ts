import type { Feature, MultiPolygon } from 'geojson'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import { fetchAllFeatures } from '@/utils/api/fetch-all-features'

const GREEN_AREAS_PATH = process.env.NEXT_PUBLIC_API_GREEN_AREAS_PATH!
const GREEN_AREAS_PAGE_SIZE = Number(
  process.env.NEXT_PUBLIC_API_GREEN_AREAS_PAGE_SIZE,
)

export function getGreenAreas(
  cityId: number,
): Promise<Feature<MultiPolygon, GreenAreaProperties>[]> {
  return fetchAllFeatures<GreenAreaProperties>(
    GREEN_AREAS_PATH,
    GREEN_AREAS_PAGE_SIZE,
    { city_id: cityId },
  )
}
