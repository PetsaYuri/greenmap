import { getScenario } from '../api/get-scenario'
import { storeOpenedScenario, storePlantings } from './scenario-storage'
import { toOpenedScenario } from './to-opened-scenario'

export async function openScenario(id: number, ownerId: number): Promise<void> {
  const scenario = await getScenario(id)
  const plantings = scenario.plantings.map((planting) => ({
    ...planting,
    id: crypto.randomUUID(),
  }))

  storePlantings(plantings)
  storeOpenedScenario(toOpenedScenario(scenario, plantings, ownerId))
}
