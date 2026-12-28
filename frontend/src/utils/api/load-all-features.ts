import type {
  Feature,
  FeatureCollection,
  GeoJsonProperties,
  MultiPolygon,
} from 'geojson'
import { sendRequest } from './send-request'

const LOAD_ALL_TIMEOUT_MS = Number(
  process.env.NEXT_PUBLIC_API_LOAD_ALL_TIMEOUT_MS,
)

export async function loadAllFeatures<P = GeoJsonProperties>(
  path: string,
  cityId: number,
): Promise<Feature<MultiPolygon, P>[]> {
  const { data } = await sendRequest<FeatureCollection<MultiPolygon, P>>(
    `${path}?city_id=${cityId}&load_all=true`,
    { signal: AbortSignal.timeout(LOAD_ALL_TIMEOUT_MS) },
  )

  return data.features
}
