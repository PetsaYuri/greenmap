import type { IndicatorChange } from './indicator-change.interface.js'

export interface ScenarioCellResult {
  id: number
  inspire_code: string
  new_green_area_square_meters: number
  replaced_green_area_square_meters: number
  crown_on_free_land_square_meters: number
  crown_on_replaced_land_square_meters: number
  greening_share: IndicatorChange
  crown_cover: IndicatorChange
  access_share: IndicatorChange
  cooling: IndicatorChange
  co2_absorption: IndicatorChange
  pollutant_removal: IndicatorChange
}
