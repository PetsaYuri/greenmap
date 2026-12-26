import type { AirQualityPeriod } from '../enums/air-quality-period.js'
import type { AirQualityCell } from './air-quality-cell.interface.js'

export interface AirQualityCells {
  source: string
  period: `${AirQualityPeriod}`
  cells: AirQualityCell[]
}
