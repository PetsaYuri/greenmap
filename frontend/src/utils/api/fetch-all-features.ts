import type {
  Feature,
  FeatureCollection,
  GeoJsonProperties,
  MultiPolygon,
} from 'geojson'
import { fetchData } from './fetch-data'

export async function fetchAllFeatures<P = GeoJsonProperties>(
  path: string,
  pageSize: number,
  params: Record<string, string | number> = {},
): Promise<Feature<MultiPolygon, P>[]> {
  const features: Feature<MultiPolygon, P>[] = []
  let page = 0
  let hasMore = true

  while (hasMore) {
    const { data, pagination } = await fetchData<
      FeatureCollection<MultiPolygon, P>
    >(path, { ...params, page, size: pageSize })

    features.push(...data.features)
    page += 1
    hasMore =
      data.features.length > 0 && features.length < (pagination?.total ?? 0)
  }

  return features
}
