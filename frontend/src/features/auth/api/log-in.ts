import type { Credentials } from '@/shared/interfaces/credentials.interface'
import type { User } from '@/shared/interfaces/user.interface'
import { postData } from '@/utils/api/post-data'

const LOGIN_PATH = process.env.NEXT_PUBLIC_API_LOGIN_PATH!

export async function logIn(credentials: Credentials): Promise<User> {
  const { data } = await postData<User>(LOGIN_PATH, credentials)

  return data
}
