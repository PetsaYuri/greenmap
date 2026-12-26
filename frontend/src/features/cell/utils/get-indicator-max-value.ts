import type { Feature, MultiPolygon } from 'geojson'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import type { CellIndicator } from '../enums/cell-indicator.enum'

export function getIndicatorMaxValue(
  cells: Feature<MultiPolygon, CellProperties>[],
  indicator: CellIndicator,
): number {
  return Math.max(
    0,
    ...cells.map((cell) => cell.properties.indicators?.[indicator] ?? 0),
  )
}
