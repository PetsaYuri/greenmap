import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import { sendRequest } from './send-request'

export function fetchData<T>(
  path: string,
  params: Record<string, string | number> = {},
): Promise<AppResponseBody<T>> {
  const query = new URLSearchParams(
    Object.entries(params).map(([name, value]) => [name, String(value)]),
  )
  const queryString = query.size > 0 ? `?${query}` : ''

  return sendRequest<T>(`${path}${queryString}`)
}
