import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import type { ReviewObservation } from '@/shared/interfaces/review-observation.interface'
import { fetchData } from '@/utils/api/fetch-data'

const OBSERVATIONS_PATH = process.env.NEXT_PUBLIC_API_OBSERVATIONS_PATH!

export function getNewObservations(): Promise<
  AppResponseBody<ReviewObservation[]>
> {
  return fetchData<ReviewObservation[]>(`${OBSERVATIONS_PATH}/new`)
}
