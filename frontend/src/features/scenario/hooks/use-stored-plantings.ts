import { useEffect, useState } from 'react'
import { PLANTINGS_STORAGE_KEY } from '../constants/plantings-storage-key'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

function readStoredPlantings(): ScenarioPlantingDraft[] {
  return JSON.parse(sessionStorage.getItem(PLANTINGS_STORAGE_KEY) ?? '[]')
}

export function useStoredPlantings() {
  const [plantings, setPlantings] = useState(readStoredPlantings)

  useEffect(() => {
    sessionStorage.setItem(PLANTINGS_STORAGE_KEY, JSON.stringify(plantings))
  }, [plantings])

  return [plantings, setPlantings] as const
}
