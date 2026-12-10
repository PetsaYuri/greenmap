import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import { HTTP_STATUS } from '../constants/http-status'
import { ApiConnectionError } from '../errors/api-connection.error'
import { ApiResponseError } from '../errors/api-response.error'
import { readErrorMessage } from './read-error-message'

const API_BASE_PATH = process.env.NEXT_PUBLIC_API_BASE_PATH!
const REQUEST_TIMEOUT_MS = Number(
  process.env.NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS,
)

export async function sendRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<AppResponseBody<T>> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_PATH}${path}`, {
      ...init,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch {
    throw new ApiConnectionError()
  }

  if (response.status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    throw new ApiConnectionError()
  }

  if (!response.ok) {
    throw new ApiResponseError(
      response.status,
      await readErrorMessage(response),
    )
  }

  if (response.status === HTTP_STATUS.NO_CONTENT) {
    return { data: undefined as T, pagination: null }
  }

  return (await response.json()) as AppResponseBody<T>
}
