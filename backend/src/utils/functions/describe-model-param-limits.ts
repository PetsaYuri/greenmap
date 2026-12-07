import { MODEL_PARAM_UPPER_LIMITS } from '../constants/model-param-upper-limits.js'
import { POSITIVE_MODEL_PARAM_KEYS } from '../constants/positive-model-param-keys.js'

export function describeModelParamLimits(): string {
  return [
    ...Object.entries(MODEL_PARAM_UPPER_LIMITS).map(
      ([key, upperLimit]) => `${key}: at most ${upperLimit}`,
    ),
    ...POSITIVE_MODEL_PARAM_KEYS.map((key) => `${key}: greater than 0`),
  ].join(', ')
}
