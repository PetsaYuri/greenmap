import type { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import type { AirQualityCell } from '@/shared/interfaces/air-quality-cell.interface'

export interface AirQualityDetailsProps {
  cell: AirQualityCell | null
  period: AirQualityPeriod
}
