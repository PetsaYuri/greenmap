import type { IndicatorViewMode } from '../../enums/indicator-view-mode.enum'

export interface IndicatorViewModeSwitchProps {
  viewMode: IndicatorViewMode
  onViewModeChange: (viewMode: IndicatorViewMode) => void
}
