import type { AirPollutant } from '@/features/air-quality/enums/air-pollutant.enum'
import type { OrganismGroup } from '@/shared/enums/organism-group'
import type { CellIndicator } from '../../enums/cell-indicator.enum'

export interface IndicatorSwitcherProps {
  indicator: CellIndicator
  pollutant?: AirPollutant | null
  organismGroup?: OrganismGroup | null
  onIndicatorChange: (indicator: CellIndicator) => void
  onPollutantChange?: (pollutant: AirPollutant | null) => void
  onOrganismGroupChange?: (organismGroup: OrganismGroup | null) => void
}
