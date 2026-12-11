import type { AirPollutant } from '@/features/air-quality/enums/air-pollutant.enum'
import type { CellIndicator } from '../../enums/cell-indicator.enum'

export interface IndicatorSwitcherProps {
  indicator: CellIndicator
  pollutant?: AirPollutant | null
  onIndicatorChange: (indicator: CellIndicator) => void
  onPollutantChange?: (pollutant: AirPollutant | null) => void
}
