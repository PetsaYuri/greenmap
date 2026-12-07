import { INDICATOR_CLASS_BOUNDARIES } from '@/utils/constants/indicator-class-boundaries'
import type { CellIndicator } from '../enums/cell-indicator.enum'

export function getIndicatorClassIndex(
  value: number,
  maxValue: number,
  indicator: CellIndicator,
): number {
  if (maxValue === 0) {
    return 0
  }

  const upperBoundaries = INDICATOR_CLASS_BOUNDARIES[indicator].slice(1, -1)
  const classIndex = upperBoundaries.findIndex(
    (boundary) => value / maxValue < boundary,
  )

  return classIndex === -1 ? upperBoundaries.length : classIndex
}
