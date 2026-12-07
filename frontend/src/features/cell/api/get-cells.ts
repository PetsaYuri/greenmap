import type { Feature, MultiPolygon } from 'geojson'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import { fetchAllFeatures } from '@/utils/api/fetch-all-features'

const CELLS_PATH = process.env.NEXT_PUBLIC_API_CELLS_PATH!
const CELLS_PAGE_SIZE = Number(process.env.NEXT_PUBLIC_API_CELLS_PAGE_SIZE)

export function getCells(
  cityId: number,
): Promise<Feature<MultiPolygon, CellProperties>[]> {
  return fetchAllFeatures<CellProperties>(CELLS_PATH, CELLS_PAGE_SIZE, {
    city_id: cityId,
  })
}
