import { AirPollutant } from '../enums/air-pollutant.enum'

export const AIR_CLASS_BOUNDARIES: Record<AirPollutant, number[]> = {
  [AirPollutant.PM25]: [0, 5, 15, 25, 50],
  [AirPollutant.PM10]: [0, 15, 45, 75, 100],
}
