export interface StationRow {
  id: number
  name: string
  longitude: number
  latitude: number
  measuredAt: Date | null
  pm1: number | null
  pm25: number | null
  pm10: number | null
}
