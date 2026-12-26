export interface LunStation {
  id: number
  name: string
  city: string
  lat: number
  lng: number
  avgPm10: number | null
  avgPm25: number | null
  avgPm100: number | null
  updated: string
}
