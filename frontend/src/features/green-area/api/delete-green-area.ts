import { sendRequest } from '@/utils/api/send-request'

const GREEN_AREAS_PATH = process.env.NEXT_PUBLIC_API_GREEN_AREAS_PATH!

export async function deleteGreenArea(id: number): Promise<void> {
  await sendRequest(`${GREEN_AREAS_PATH}/${id}`, { method: 'DELETE' })
}
