import type { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import type { ScenarioCalculation } from '@/shared/interfaces/scenario-calculation.interface'

export interface ScenarioResultsPanelProps {
  calculation: ScenarioCalculation
  indicator: CellIndicator
  selectedCellId: number | null
  isCollapsed: boolean
  onCellSelect: (id: number) => void
  onCollapseToggle: () => void
}
