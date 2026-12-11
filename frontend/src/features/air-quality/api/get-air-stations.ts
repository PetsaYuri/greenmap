import type { AirStations } from '@/shared/interfaces/air-stations.interface'
import { fetchData } from '@/utils/api/fetch-data'

const AIR_STATIONS_PATH = process.env.NEXT_PUBLIC_API_AIR_STATIONS_PATH!

export async function getAirStations(): Promise<AirStations> {
  const { data } = await fetchData<AirStations>(AIR_STATIONS_PATH)

  return data
}
