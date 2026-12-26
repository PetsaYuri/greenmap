import type { AirQualityCell } from '@/shared/interfaces/air-quality-cell.interface'
import { AIR_CLASS_BOUNDARIES } from '../constants/air-class-boundaries'
import type { AirPollutant } from '../enums/air-pollutant.enum'

export function toAirClassNames(
  cells: AirQualityCell[],
  pollutant: AirPollutant,
): Map<number, string> {
  const boundaries = AIR_CLASS_BOUNDARIES[pollutant]

  return new Map(
    cells.flatMap((cell) => {
      const concentration = cell[pollutant]?.value

      if (concentration === undefined) {
        return []
      }

      const classIndex = boundaries.findLastIndex(
        (boundary) => concentration >= boundary,
      )

      return [[cell.id, `air-class-${classIndex}`]]
    }),
  )
}
