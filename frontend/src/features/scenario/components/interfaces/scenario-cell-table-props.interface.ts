import type { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import type { ScenarioCellResult } from '@/shared/interfaces/scenario-cell-result.interface'

export interface ScenarioCellTableProps {
  results: ScenarioCellResult[]
  indicator: CellIndicator
  selectedCellId: number | null
  onCellSelect: (id: number) => void
}
