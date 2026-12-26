import { PrecisionLevel } from '@/shared/enums/precision-level'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'

export const PRECISION_LEVEL_MESSAGE_KEYS: Record<
  PrecisionLevel,
  ScenarioMessageKey
> = {
  [PrecisionLevel.HIGH]: ScenarioMessageKey.PRECISION_HIGH,
  [PrecisionLevel.MEDIUM]: ScenarioMessageKey.PRECISION_MEDIUM,
  [PrecisionLevel.LOW]: ScenarioMessageKey.PRECISION_LOW,
}
