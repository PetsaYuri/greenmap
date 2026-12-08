import type { ScenarioCalculation } from '@/shared/interfaces/scenario-calculation.interface'

export interface ScenarioCalculationState {
  calculation: ScenarioCalculation | null
  error: unknown
  isCalculating: boolean
  calculate: () => void
}
