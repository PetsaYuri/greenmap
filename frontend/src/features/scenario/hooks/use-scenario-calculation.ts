import { useState } from 'react'
import { calculateScenario } from '../api/calculate-scenario'
import type { ScenarioCalculationOutcome } from '../interfaces/scenario-calculation-outcome.interface'
import type { ScenarioCalculationState } from '../interfaces/scenario-calculation-state.interface'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

export function useScenarioCalculation(
  plantings: ScenarioPlantingDraft[],
): ScenarioCalculationState {
  const [pendingPlantings, setPendingPlantings] = useState<
    ScenarioPlantingDraft[] | null
  >(null)
  const [outcome, setOutcome] = useState<ScenarioCalculationOutcome | null>(
    null,
  )
  const currentOutcome = outcome?.plantings === plantings ? outcome : null

  const calculate = () => {
    const calculatedPlantings = plantings

    setPendingPlantings(calculatedPlantings)
    calculateScenario(calculatedPlantings)
      .then((calculation) => {
        setOutcome({ plantings: calculatedPlantings, calculation, error: null })
      })
      .catch((error: unknown) => {
        setOutcome({ plantings: calculatedPlantings, calculation: null, error })
      })
      .finally(() => {
        setPendingPlantings((current) =>
          current === calculatedPlantings ? null : current,
        )
      })
  }

  return {
    calculation: currentOutcome?.calculation ?? null,
    error: currentOutcome?.error ?? null,
    isCalculating: pendingPlantings === plantings,
    calculate,
  }
}
