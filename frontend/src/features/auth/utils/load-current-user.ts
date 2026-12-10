import type { User } from '@/shared/interfaces/user.interface'
import { HTTP_STATUS } from '@/utils/constants/http-status'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { getProfile } from '../api/get-profile'
import { refreshUserToken } from '../api/refresh-user-token'

export async function loadCurrentUser(): Promise<User | null> {
  try {
    return await getProfile()
  } catch (error) {
    const isTokenExpired =
      error instanceof ApiResponseError &&
      error.status === HTTP_STATUS.UNAUTHORIZED

    if (!isTokenExpired) {
      return null
    }
  }

  try {
    return await refreshUserToken()
  } catch {
    return null
  }
}
