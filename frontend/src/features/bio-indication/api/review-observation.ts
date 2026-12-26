import type { ReviewObservationRequest } from '@/shared/interfaces/review-observation-request.interface'
import { sendRequest } from '@/utils/api/send-request'

const OBSERVATIONS_PATH = process.env.NEXT_PUBLIC_API_OBSERVATIONS_PATH!

export async function reviewObservation(
  id: number,
  request: ReviewObservationRequest,
): Promise<void> {
  await sendRequest(`${OBSERVATIONS_PATH}/${id}/review`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
}
