import type { UserDto } from '../../users/dto/user.dto.js'
import type { AuthCookie } from './auth-cookie.interface.js'

export interface AuthSession {
  user: UserDto
  cookies: AuthCookie[]
}
