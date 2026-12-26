import type { User } from '@/shared/interfaces/user.interface'
import { getProfile } from '../api/get-profile'

export async function loadCurrentUser(): Promise<User | null> {
  try {
    return await getProfile()
  } catch {
    return null
  }
}
