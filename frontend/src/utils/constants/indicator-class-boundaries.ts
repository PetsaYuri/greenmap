import { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'

export const INDICATOR_CLASS_BOUNDARIES: Record<CellIndicator, number[]> = {
  [CellIndicator.GREENING_SHARE]: [0, 0.05, 0.1, 0.2, 0.4, 1],
  [CellIndicator.CROWN_COVER]: [0, 0.05, 0.1, 0.2, 0.4, 1],
  [CellIndicator.ACCESS_SHARE]: [0, 0.2, 0.4, 0.6, 0.8, 1],
  [CellIndicator.COOLING]: [0, 0.05, 0.1, 0.2, 0.4, 1],
  [CellIndicator.CO2_ABSORPTION]: [0, 0.05, 0.1, 0.2, 0.4, 1],
  [CellIndicator.POLLUTANT_REMOVAL]: [0, 0.05, 0.1, 0.2, 0.4, 1],
}
