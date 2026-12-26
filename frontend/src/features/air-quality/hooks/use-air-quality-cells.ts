import { useEffect, useState } from 'react'
import type { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import type { AirQualityCell } from '@/shared/interfaces/air-quality-cell.interface'
import type { AirQualityCells } from '@/shared/interfaces/air-quality-cells.interface'
import { getAirQualityCells } from '../api/get-air-quality-cells'

export function useAirQualityCells(period: AirQualityPeriod): AirQualityCell[] {
  const [airQuality, setAirQuality] = useState<AirQualityCells | null>(null)

  useEffect(() => {
    let isCancelled = false

    getAirQualityCells(period)
      .then((loadedAirQuality) => {
        if (!isCancelled) {
          setAirQuality(loadedAirQuality)
        }
      })
      .catch(() => {})

    return () => {
      isCancelled = true
    }
  }, [period])

  return airQuality?.period === period ? airQuality.cells : []
}
