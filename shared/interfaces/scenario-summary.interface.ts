import type { ScenarioEfficiency } from './scenario-efficiency.interface.js'
import type { ScenarioPrecision } from './scenario-precision.interface.js'

export interface ScenarioSummary {
  planting_area_square_meters: number
  new_green_area_square_meters: number
  new_crown_area_square_meters: number
  co2_absorption_delta: number
  pollutant_removal_delta: number
  buildings_gaining_access: number
  precision: ScenarioPrecision
  efficiency: ScenarioEfficiency
}
