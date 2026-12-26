import type { UserRole } from '../enums/user-role.js'

export interface User {
  id: number
  email: string
  role: `${UserRole}`
  created_at: string
}
