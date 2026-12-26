import type { User } from '@/shared/interfaces/user.interface'

export interface CurrentUserState {
  user: User | null
  isLoading: boolean
  logOutCurrentUser: () => Promise<void>
}
