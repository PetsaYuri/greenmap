import type { ScenarioCalculationState } from '../../interfaces/scenario-calculation-state.interface'

export interface ScenarioCalculationControlProps {
  calculationState: ScenarioCalculationState
  excludedNumbers: number[]
}
