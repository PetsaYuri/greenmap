import { HTTP_STATUS } from '@/utils/constants/http-status'
import { AuthMessageKey } from '@/utils/i18n/enums/auth-message-key.enum'

export const AUTH_ERROR_MESSAGE_KEYS: Record<number, AuthMessageKey> = {
  [HTTP_STATUS.BAD_REQUEST]: AuthMessageKey.INVALID_DATA,
  [HTTP_STATUS.UNAUTHORIZED]: AuthMessageKey.INVALID_CREDENTIALS,
  [HTTP_STATUS.CONFLICT]: AuthMessageKey.EMAIL_TAKEN,
}
