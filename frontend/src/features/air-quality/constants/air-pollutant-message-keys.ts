import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'
import { AirPollutant } from '../enums/air-pollutant.enum'

export const AIR_POLLUTANT_MESSAGE_KEYS = {
  [AirPollutant.PM25]: AirQualityMessageKey.PM25,
  [AirPollutant.PM10]: AirQualityMessageKey.PM10,
} as const
