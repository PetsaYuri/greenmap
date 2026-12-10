import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { storeOpenedScenario, storePlantings } from './scenario-storage'
import { toOpenedScenario } from './to-opened-scenario'

export function openScenario(scenario: Scenario, ownerId: number | null): void {
  const plantings = scenario.plantings.map((planting) => ({
    ...planting,
    id: crypto.randomUUID(),
  }))

  storePlantings(plantings)
  storeOpenedScenario(toOpenedScenario(scenario, plantings, ownerId))
}
