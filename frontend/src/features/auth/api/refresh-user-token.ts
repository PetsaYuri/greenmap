import type { User } from '@/shared/interfaces/user.interface'
import { postData } from '@/utils/api/post-data'

const REFRESH_PATH = process.env.NEXT_PUBLIC_API_REFRESH_PATH!

export async function refreshUserToken(): Promise<User> {
  const { data } = await postData<User>(REFRESH_PATH, {})

  return data
}
