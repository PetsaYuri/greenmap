import { useEffect, useState } from 'react'
import { calculateScenario } from '../api/calculate-scenario'
import type { ScenarioCalculationOutcome } from '../interfaces/scenario-calculation-outcome.interface'
import type { ScenarioCalculationState } from '../interfaces/scenario-calculation-state.interface'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

const CALCULATION_DELAY_MS = Number(
  process.env.NEXT_PUBLIC_SCENARIO_CALCULATION_DELAY_MS,
)

export function useScenarioCalculation(
  plantings: ScenarioPlantingDraft[],
): ScenarioCalculationState {
  const [outcome, setOutcome] = useState<ScenarioCalculationOutcome | null>(
    null,
  )
  const [retryCount, setRetryCount] = useState(0)
  const isCalculable = plantings.length > 0
  const currentOutcome =
    isCalculable && outcome?.plantings === plantings ? outcome : null

  useEffect(() => {
    if (!isCalculable) {
      return
    }

    let isCancelled = false

    const timer = setTimeout(() => {
      calculateScenario(plantings)
        .then((calculation) => {
          if (!isCancelled) {
            setOutcome({ plantings, calculation, error: null })
          }
        })
        .catch((error: unknown) => {
          if (!isCancelled) {
            setOutcome({ plantings, calculation: null, error })
          }
        })
    }, CALCULATION_DELAY_MS)

    return () => {
      isCancelled = true
      clearTimeout(timer)
    }
  }, [plantings, isCalculable, retryCount])

  const retry = () => {
    setOutcome(null)
    setRetryCount((count) => count + 1)
  }

  return {
    calculation: currentOutcome?.calculation ?? null,
    error: currentOutcome?.error ?? null,
    isCalculating: isCalculable && currentOutcome === null,
    retry,
  }
}
