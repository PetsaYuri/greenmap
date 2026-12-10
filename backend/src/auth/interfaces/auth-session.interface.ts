import type { UserDto } from '../../users/dto/user.dto.js'

export interface AuthSession {
  user: UserDto
  token: string
}
