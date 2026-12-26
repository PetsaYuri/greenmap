import type { Feature, MultiPolygon } from 'geojson'
import type { ReactNode } from 'react'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import type { ScenarioCellResult } from '@/shared/interfaces/scenario-cell-result.interface'

export interface CellPanelProps {
  cell: Feature<MultiPolygon, CellProperties>
  result: ScenarioCellResult | null
  onClose: () => void
  children?: ReactNode
}
