import { AirQualityPeriod } from '../../shared/enums/air-quality-period.js'

export const WHO_LEVEL_ENV_KEYS: Partial<
  Record<AirQualityPeriod, { pm25: string; pm10: string }>
> = {
  [AirQualityPeriod.DAY]: {
    pm25: 'AIR_QUALITY_WHO_PM25_DAY',
    pm10: 'AIR_QUALITY_WHO_PM10_DAY',
  },
  [AirQualityPeriod.YEAR]: {
    pm25: 'AIR_QUALITY_WHO_PM25_YEAR',
    pm10: 'AIR_QUALITY_WHO_PM10_YEAR',
  },
}
