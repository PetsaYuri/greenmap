import { GreenType } from '../../shared/enums/green-type.js'
import { MODEL_PARAM_KEYS } from './model-param-keys.js'

export const CROWN_SHARE_PARAM_KEYS: Record<GreenType, string> = {
  [GreenType.PARK]: MODEL_PARAM_KEYS.CROWN_SHARE_PARK,
  [GreenType.SQUARE]: MODEL_PARAM_KEYS.CROWN_SHARE_SQUARE,
  [GreenType.FOREST]: MODEL_PARAM_KEYS.CROWN_SHARE_FOREST,
  [GreenType.LAWN]: MODEL_PARAM_KEYS.CROWN_SHARE_LAWN,
}
