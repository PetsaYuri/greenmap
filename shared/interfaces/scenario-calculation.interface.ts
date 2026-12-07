import type { ScenarioCellResult } from './scenario-cell-result.interface.js'
import type { ScenarioSummary } from './scenario-summary.interface.js'

export interface ScenarioCalculation {
  baseline_version_id: number
  cells: ScenarioCellResult[]
  summary: ScenarioSummary
}
