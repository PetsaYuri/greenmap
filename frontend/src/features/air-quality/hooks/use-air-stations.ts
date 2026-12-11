import { useEffect, useState } from 'react'
import type { AirStation } from '@/shared/interfaces/air-station.interface'
import { getAirStations } from '../api/get-air-stations'

export function useAirStations(): AirStation[] {
  const [stations, setStations] = useState<AirStation[]>([])

  useEffect(() => {
    let isCancelled = false

    getAirStations()
      .then((airStations) => {
        if (!isCancelled) {
          setStations(airStations.stations)
        }
      })
      .catch(() => {})

    return () => {
      isCancelled = true
    }
  }, [])

  return stations
}
