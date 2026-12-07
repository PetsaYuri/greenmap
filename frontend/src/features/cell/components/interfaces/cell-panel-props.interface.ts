import type { Feature, MultiPolygon } from 'geojson'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'

export interface CellPanelProps {
  cell: Feature<MultiPolygon, CellProperties>
  onClose: () => void
}
