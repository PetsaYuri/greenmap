import type { Feature, MultiPolygon } from 'geojson'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import type { ScenarioCellResult } from '@/shared/interfaces/scenario-cell-result.interface'
import type { CellIndicator } from '../../enums/cell-indicator.enum'
import type { IndicatorViewMode } from '../../enums/indicator-view-mode.enum'

export interface CellLayerProps {
  cells: Feature<MultiPolygon, CellProperties>[]
  indicator: CellIndicator
  maxValue: number
  selectedCellId: number | null
  cellResults: Map<number, ScenarioCellResult>
  viewMode: IndicatorViewMode
  colorClassNames: Map<number, string> | null
}
