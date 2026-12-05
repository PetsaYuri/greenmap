import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import { ApiConnectionError } from '../errors/api-connection.error'
import { ApiResponseError } from '../errors/api-response.error'

const API_BASE_PATH = process.env.NEXT_PUBLIC_API_BASE_PATH!
const REQUEST_TIMEOUT_MS = Number(
  process.env.NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS,
)
const INTERNAL_SERVER_ERROR_STATUS = 500

export async function fetchData<T>(
  path: string,
  params: Record<string, string | number> = {},
): Promise<AppResponseBody<T>> {
  const query = new URLSearchParams(
    Object.entries(params).map(([name, value]) => [name, String(value)]),
  )
  const queryString = query.size > 0 ? `?${query}` : ''

  let response: Response

  try {
    response = await fetch(`${API_BASE_PATH}${path}${queryString}`, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch {
    throw new ApiConnectionError()
  }

  if (response.status >= INTERNAL_SERVER_ERROR_STATUS) {
    throw new ApiConnectionError()
  }

  if (!response.ok) {
    throw new ApiResponseError(response.status)
  }

  return (await response.json()) as AppResponseBody<T>
}
