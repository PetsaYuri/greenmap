import type { User } from '@/shared/interfaces/user.interface'
import { fetchData } from '@/utils/api/fetch-data'

const PROFILE_PATH = process.env.NEXT_PUBLIC_API_PROFILE_PATH!

export async function getProfile(): Promise<User> {
  const { data } = await fetchData<User>(PROFILE_PATH)

  return data
}
