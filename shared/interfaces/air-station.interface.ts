export interface AirStation {
  id: number
  name: string
  longitude: number
  latitude: number
  latest_measurement: {
    measured_at: string
    pm1: number | null
    pm25: number | null
    pm10: number | null
  } | null
}
