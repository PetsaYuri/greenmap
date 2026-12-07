import type { CellIndicator } from '../../enums/cell-indicator.enum'

export interface IndicatorSwitcherProps {
  indicator: CellIndicator
  onIndicatorChange: (indicator: CellIndicator) => void
}
