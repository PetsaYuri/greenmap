import type { IncomingMessage } from 'node:http'
import type { UserRole } from '../../shared/enums/user-role.js'

export interface AuthenticatedRequest extends IncomingMessage {
  userId: number
  userRole: UserRole
}
