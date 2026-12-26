import type { Feature, MultiPolygon } from 'geojson'
import type { CreateGreenAreaRequest } from '@/shared/interfaces/create-green-area-request.interface'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import { postData } from '@/utils/api/post-data'

const GREEN_AREAS_PATH = process.env.NEXT_PUBLIC_API_GREEN_AREAS_PATH!

export async function createGreenArea(
  request: CreateGreenAreaRequest,
): Promise<Feature<MultiPolygon, GreenAreaProperties>> {
  const { data } = await postData<Feature<MultiPolygon, GreenAreaProperties>>(
    GREEN_AREAS_PATH,
    request,
  )

  return data
}
