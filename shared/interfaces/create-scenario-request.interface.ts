import type { ScenarioCalculationRequest } from './scenario-calculation-request.interface.js'

export interface CreateScenarioRequest extends ScenarioCalculationRequest {
  name: string
}
