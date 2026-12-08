import type { Feature, MultiPolygon } from 'geojson'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import type { CellIndicator } from '../../enums/cell-indicator.enum'

export interface CellLayerProps {
  cells: Feature<MultiPolygon, CellProperties>[]
  indicator: CellIndicator
  maxValue: number
  selectedCellId: number | null
  affectedCellIds: Set<number>
}
