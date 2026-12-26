import type { Feature, MultiPolygon } from 'geojson'
import type { City } from '@/shared/interfaces/city.interface'
import { fetchData } from '@/utils/api/fetch-data'

const CITIES_PATH = process.env.NEXT_PUBLIC_API_CITIES_PATH!

export async function getCity(
  id: number,
): Promise<Feature<MultiPolygon, City>> {
  const { data } = await fetchData<Feature<MultiPolygon, City>>(
    `${CITIES_PATH}/${id}`,
  )

  return data
}
