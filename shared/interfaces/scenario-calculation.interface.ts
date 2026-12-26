import type { ScenarioCellResult } from './scenario-cell-result.interface.js'
import type { ScenarioPlantingArea } from './scenario-planting-area.interface.js'
import type { ScenarioSummary } from './scenario-summary.interface.js'

export interface ScenarioCalculation {
  baseline_version_id: number
  plantings: ScenarioPlantingArea[]
  cells: ScenarioCellResult[]
  summary: ScenarioSummary
}
