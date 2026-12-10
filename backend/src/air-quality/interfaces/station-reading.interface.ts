export interface StationReading {
  sourceId: number
  name: string
  longitude: number
  latitude: number
  measuredAt: Date
  pm1: number | null
  pm25: number | null
  pm10: number | null
}
