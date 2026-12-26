import type { CellIndicators } from './cell-indicators.interface.js'

export interface CellProperties {
  id: number
  inspire_code: string
  area_square_meters: number
  indicators: CellIndicators | null
}
