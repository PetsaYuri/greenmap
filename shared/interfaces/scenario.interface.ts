import type { ScenarioCalculation } from './scenario-calculation.interface.js'
import type { ScenarioListItem } from './scenario-list-item.interface.js'
import type { ScenarioPlanting } from './scenario-planting.interface.js'

export interface Scenario extends ScenarioListItem {
  plantings: ScenarioPlanting[]
  forecast: ScenarioCalculation
}
