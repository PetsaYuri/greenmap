import type { PrecisionLevel } from '../enums/precision-level.js'

export interface IndicatorPrecision {
  uncertainty: number
  precision: number
  level: PrecisionLevel
}
