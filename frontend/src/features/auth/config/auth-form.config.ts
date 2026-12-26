import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { AuthMessageKey } from '@/utils/i18n/enums/auth-message-key.enum'
import { logIn } from '../api/log-in'
import { register } from '../api/register'
import { AuthMode } from '../enums/auth-mode.enum'

export const AUTH_FORM_CONFIG = {
  [AuthMode.LOGIN]: {
    titleKey: AuthMessageKey.LOGIN_TITLE,
    submitKey: AuthMessageKey.LOG_IN,
    linkKey: AuthMessageKey.TO_REGISTRATION,
    linkPath: PAGE_PATHS.REGISTRATION,
    passwordAutoComplete: 'current-password',
    submit: logIn,
  },
  [AuthMode.REGISTRATION]: {
    titleKey: AuthMessageKey.REGISTRATION_TITLE,
    submitKey: AuthMessageKey.REGISTER,
    linkKey: AuthMessageKey.TO_LOGIN,
    linkPath: PAGE_PATHS.LOGIN,
    passwordAutoComplete: 'new-password',
    submit: register,
  },
}
