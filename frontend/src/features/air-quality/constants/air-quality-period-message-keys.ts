import { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'

export const AIR_QUALITY_PERIOD_MESSAGE_KEYS = {
  [AirQualityPeriod.DAY]: AirQualityMessageKey.PERIOD_DAY,
  [AirQualityPeriod.MONTH]: AirQualityMessageKey.PERIOD_MONTH,
  [AirQualityPeriod.YEAR]: AirQualityMessageKey.PERIOD_YEAR,
} as const
