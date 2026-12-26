import { INDICATOR_CLASS_BOUNDARIES } from '@/utils/constants/indicator-class-boundaries'
import type { CellIndicator } from '../enums/cell-indicator.enum'

export function getIndicatorRanges(
  maxValue: number,
  indicator: CellIndicator,
): [number, number][] {
  const boundaries = INDICATOR_CLASS_BOUNDARIES[indicator]

  return boundaries
    .slice(0, -1)
    .map((boundary, index) => [
      boundary * maxValue,
      boundaries[index + 1] * maxValue,
    ])
}
