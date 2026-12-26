import type { Feature, MultiPolygon } from 'geojson'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'

export interface CellClickHandlerProps {
  cells: Feature<MultiPolygon, CellProperties>[]
  onCellSelect: (cellId: number | null) => void
}
