import type { AirQualityValue } from './air-quality-value.interface.js'

export interface AirQualityCell {
  id: number
  stations_count: number
  pm25: AirQualityValue | null
  pm10: AirQualityValue | null
}
