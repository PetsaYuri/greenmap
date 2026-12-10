import type { Credentials } from '@/shared/interfaces/credentials.interface'
import type { User } from '@/shared/interfaces/user.interface'
import { postData } from '@/utils/api/post-data'

const REGISTRATION_PATH = process.env.NEXT_PUBLIC_API_REGISTRATION_PATH!

export async function register(credentials: Credentials): Promise<User> {
  const { data } = await postData<User>(REGISTRATION_PATH, credentials)

  return data
}
