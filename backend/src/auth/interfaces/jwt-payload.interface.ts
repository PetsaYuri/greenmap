import type { UserRole } from '../../shared/enums/user-role.js'

export interface JwtPayload {
  sub: number
  role: UserRole
}
