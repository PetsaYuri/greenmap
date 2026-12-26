import { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'

export const EFFICIENCY_UNIT_MESSAGE_KEYS: Record<
  CellIndicator,
  ScenarioMessageKey
> = {
  [CellIndicator.GREENING_SHARE]: ScenarioMessageKey.EFFICIENCY_UNIT_AREA,
  [CellIndicator.CROWN_COVER]: ScenarioMessageKey.EFFICIENCY_UNIT_AREA,
  [CellIndicator.ACCESS_SHARE]: ScenarioMessageKey.EFFICIENCY_UNIT_BUILDINGS,
  [CellIndicator.COOLING]: ScenarioMessageKey.EFFICIENCY_UNIT_COOLING,
  [CellIndicator.CO2_ABSORPTION]: ScenarioMessageKey.EFFICIENCY_UNIT_MASS,
  [CellIndicator.POLLUTANT_REMOVAL]: ScenarioMessageKey.EFFICIENCY_UNIT_MASS,
}
