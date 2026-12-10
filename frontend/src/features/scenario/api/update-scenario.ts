import type { CreateScenarioRequest } from '@/shared/interfaces/create-scenario-request.interface'
import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { sendRequest } from '@/utils/api/send-request'

const SCENARIOS_PATH = process.env.NEXT_PUBLIC_API_SCENARIOS_PATH!

export async function updateScenario(
  id: number,
  changes: Partial<CreateScenarioRequest>,
): Promise<Scenario> {
  const { data } = await sendRequest<Scenario>(`${SCENARIOS_PATH}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  })

  return data
}
