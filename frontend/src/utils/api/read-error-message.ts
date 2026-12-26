import type { ApiErrorBody } from './interfaces/api-error-body.interface'

export async function readErrorMessage(
  response: Response,
): Promise<string | null> {
  try {
    const { message } = (await response.json()) as ApiErrorBody

    if (Array.isArray(message)) {
      return message.join('; ')
    }

    return message ?? null
  } catch {
    return null
  }
}
