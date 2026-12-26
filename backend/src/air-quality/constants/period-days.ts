import { AirQualityPeriod } from '../../shared/enums/air-quality-period.js'

export const PERIOD_DAYS: Record<AirQualityPeriod, number> = {
  [AirQualityPeriod.DAY]: 1,
  [AirQualityPeriod.MONTH]: 30,
  [AirQualityPeriod.YEAR]: 365,
}
