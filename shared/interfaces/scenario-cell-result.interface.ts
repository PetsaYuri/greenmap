import type { IndicatorChange } from './indicator-change.interface.js'

export interface ScenarioCellResult {
  id: number
  inspire_code: string
  greening_share: IndicatorChange
  crown_cover: IndicatorChange
  access_share: IndicatorChange
  cooling: IndicatorChange
  co2_absorption: IndicatorChange
  pollutant_removal: IndicatorChange
}
