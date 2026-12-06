import type { Feature, FeatureCollection, MultiPolygon } from 'geojson'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import { fetchData } from '@/utils/api/fetch-data'

const GREEN_AREAS_PATH = process.env.NEXT_PUBLIC_API_GREEN_AREAS_PATH!
const GREEN_AREAS_PAGE_SIZE = Number(
  process.env.NEXT_PUBLIC_API_GREEN_AREAS_PAGE_SIZE,
)

export async function getGreenAreas(
  cityId: number,
): Promise<Feature<MultiPolygon, GreenAreaProperties>[]> {
  const greenAreas: Feature<MultiPolygon, GreenAreaProperties>[] = []
  let page = 0
  let hasMore = true

  while (hasMore) {
    const { data, pagination } = await fetchData<
      FeatureCollection<MultiPolygon, GreenAreaProperties>
    >(GREEN_AREAS_PATH, {
      city_id: cityId,
      page,
      size: GREEN_AREAS_PAGE_SIZE,
    })

    greenAreas.push(...data.features)
    page += 1
    hasMore =
      data.features.length > 0 && greenAreas.length < (pagination?.total ?? 0)
  }

  return greenAreas
}
