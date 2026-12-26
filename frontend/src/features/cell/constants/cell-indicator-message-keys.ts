import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { CellIndicator } from '../enums/cell-indicator.enum'
import type { IndicatorMessageKeys } from '../interfaces/indicator-message-keys.interface'

export const CELL_INDICATOR_MESSAGE_KEYS: Record<
  CellIndicator,
  IndicatorMessageKeys
> = {
  [CellIndicator.GREENING_SHARE]: {
    name: CellMessageKey.GREENING_SHARE,
    unit: CellMessageKey.UNIT_PERCENT,
  },
  [CellIndicator.CROWN_COVER]: {
    name: CellMessageKey.CROWN_COVER,
    unit: CellMessageKey.UNIT_PERCENT,
  },
  [CellIndicator.ACCESS_SHARE]: {
    name: CellMessageKey.ACCESS_SHARE,
    unit: CellMessageKey.UNIT_PERCENT,
  },
  [CellIndicator.COOLING]: {
    name: CellMessageKey.COOLING,
    unit: CellMessageKey.UNIT_CELSIUS,
  },
  [CellIndicator.CO2_ABSORPTION]: {
    name: CellMessageKey.CO2_ABSORPTION,
    unit: CellMessageKey.UNIT_TONNES_PER_YEAR,
  },
  [CellIndicator.POLLUTANT_REMOVAL]: {
    name: CellMessageKey.POLLUTANT_REMOVAL,
    unit: CellMessageKey.UNIT_TONNES_PER_YEAR,
  },
}
