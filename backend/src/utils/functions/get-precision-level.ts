import { PrecisionLevel } from '../../shared/enums/precision-level.js'
import { PRECISION_LEVEL_LIMITS } from '../constants/precision-level-limits.js'

export function getPrecisionLevel(uncertainty: number): PrecisionLevel {
  if (uncertainty <= PRECISION_LEVEL_LIMITS.HIGH) {
    return PrecisionLevel.HIGH
  }

  if (uncertainty <= PRECISION_LEVEL_LIMITS.MEDIUM) {
    return PrecisionLevel.MEDIUM
  }

  return PrecisionLevel.LOW
}
