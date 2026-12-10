import { postData } from '@/utils/api/post-data'

const LOGOUT_PATH = process.env.NEXT_PUBLIC_API_LOGOUT_PATH!

export async function logOut(): Promise<void> {
  await postData<void>(LOGOUT_PATH, {})
}
