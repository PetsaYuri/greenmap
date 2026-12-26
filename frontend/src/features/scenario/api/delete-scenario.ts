import { sendRequest } from '@/utils/api/send-request'

const SCENARIOS_PATH = process.env.NEXT_PUBLIC_API_SCENARIOS_PATH!

export async function deleteScenario(id: number): Promise<void> {
  await sendRequest(`${SCENARIOS_PATH}/${id}`, { method: 'DELETE' })
}
