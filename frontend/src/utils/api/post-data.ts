import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import { sendRequest } from './send-request'

export function postData<T>(
  path: string,
  body: unknown,
): Promise<AppResponseBody<T>> {
  return sendRequest<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}
