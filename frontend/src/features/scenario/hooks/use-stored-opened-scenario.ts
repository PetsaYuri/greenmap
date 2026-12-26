import { useEffect, useState } from 'react'
import {
  readOpenedScenario,
  storeOpenedScenario,
} from '../utils/scenario-storage'

export function useStoredOpenedScenario() {
  const [openedScenario, setOpenedScenario] = useState(readOpenedScenario)

  useEffect(() => {
    storeOpenedScenario(openedScenario)
  }, [openedScenario])

  return [openedScenario, setOpenedScenario] as const
}
