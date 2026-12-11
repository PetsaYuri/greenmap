import type { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import type { AirPollutant } from '../../enums/air-pollutant.enum'

export interface AirQualityLegendProps {
  pollutant: AirPollutant
  period: AirQualityPeriod
  onPeriodChange: (period: AirQualityPeriod) => void
}
