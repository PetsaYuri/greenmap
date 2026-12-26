import type { CreateScenarioRequest } from './create-scenario-request.interface.js'

export interface UpdateScenarioRequest extends Partial<CreateScenarioRequest> {
  is_published?: boolean
}
