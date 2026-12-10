import { OPENED_SCENARIO_STORAGE_KEY } from '../constants/opened-scenario-storage-key'
import { PLANTINGS_STORAGE_KEY } from '../constants/plantings-storage-key'
import type { OpenedScenario } from '../interfaces/opened-scenario.interface'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'
import { areSamePlantings } from './are-same-plantings'

export function readStoredPlantings(): ScenarioPlantingDraft[] {
  return JSON.parse(sessionStorage.getItem(PLANTINGS_STORAGE_KEY) ?? '[]')
}

export function storePlantings(plantings: ScenarioPlantingDraft[]): void {
  sessionStorage.setItem(PLANTINGS_STORAGE_KEY, JSON.stringify(plantings))
}

export function readOpenedScenario(): OpenedScenario | null {
  return JSON.parse(
    sessionStorage.getItem(OPENED_SCENARIO_STORAGE_KEY) ?? 'null',
  )
}

export function storeOpenedScenario(scenario: OpenedScenario | null): void {
  sessionStorage.setItem(OPENED_SCENARIO_STORAGE_KEY, JSON.stringify(scenario))
}

export function hasUnsavedPlantings(): boolean {
  const plantings = readStoredPlantings()
  const openedScenario = readOpenedScenario()

  if (openedScenario) {
    return !areSamePlantings(plantings, openedScenario.savedPlantings)
  }

  return plantings.length > 0
}
