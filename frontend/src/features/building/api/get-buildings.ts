import type { Feature, MultiPolygon } from 'geojson'
import { fetchAllFeatures } from '@/utils/api/fetch-all-features'

const BUILDINGS_PATH = process.env.NEXT_PUBLIC_API_BUILDINGS_PATH!
const BUILDINGS_PAGE_SIZE = Number(
  process.env.NEXT_PUBLIC_API_BUILDINGS_PAGE_SIZE,
)

export function getBuildings(cityId: number): Promise<Feature<MultiPolygon>[]> {
  return fetchAllFeatures(BUILDINGS_PATH, BUILDINGS_PAGE_SIZE, {
    city_id: cityId,
  })
}
