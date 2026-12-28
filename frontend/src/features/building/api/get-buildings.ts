import type { Feature, MultiPolygon } from 'geojson'
import { loadAllFeatures } from '@/utils/api/load-all-features'

const BUILDINGS_PATH = process.env.NEXT_PUBLIC_API_BUILDINGS_PATH!

export function getBuildings(cityId: number): Promise<Feature<MultiPolygon>[]> {
  return loadAllFeatures(BUILDINGS_PATH, cityId)
}
