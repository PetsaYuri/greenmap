import type { Feature, MultiPolygon } from 'geojson'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import type { UpdateGreenAreaRequest } from '@/shared/interfaces/update-green-area-request.interface'
import { sendRequest } from '@/utils/api/send-request'

const GREEN_AREAS_PATH = process.env.NEXT_PUBLIC_API_GREEN_AREAS_PATH!

export async function updateGreenArea(
  id: number,
  request: UpdateGreenAreaRequest,
): Promise<Feature<MultiPolygon, GreenAreaProperties>> {
  const { data } = await sendRequest<
    Feature<MultiPolygon, GreenAreaProperties>
  >(`${GREEN_AREAS_PATH}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })

  return data
}
