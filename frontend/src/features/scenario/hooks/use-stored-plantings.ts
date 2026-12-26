import { useEffect, useState } from 'react'
import { readStoredPlantings, storePlantings } from '../utils/scenario-storage'

export function useStoredPlantings() {
  const [plantings, setPlantings] = useState(readStoredPlantings)

  useEffect(() => {
    storePlantings(plantings)
  }, [plantings])

  return [plantings, setPlantings] as const
}
