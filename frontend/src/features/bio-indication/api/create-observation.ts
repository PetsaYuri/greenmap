import type { CreateObservationRequest } from '@/shared/interfaces/create-observation-request.interface'
import { postData } from '@/utils/api/post-data'

const OBSERVATIONS_PATH = process.env.NEXT_PUBLIC_API_OBSERVATIONS_PATH!

export async function createObservation(
  request: CreateObservationRequest,
): Promise<void> {
  await postData(OBSERVATIONS_PATH, request)
}
