import { INDICATOR_NUMBER_FORMAT } from './indicator-number-format'

export const INDICATOR_CHANGE_NUMBER_FORMAT = {
  ...INDICATOR_NUMBER_FORMAT,
  signDisplay: 'exceptZero',
} as const
