import type { LatLngTuple } from 'leaflet'

const [centerLatitude, centerLongitude] = process.env
  .NEXT_PUBLIC_MAP_CENTER!.split(',')
  .map(Number)

export const MAP_CENTER: LatLngTuple = [centerLatitude, centerLongitude]
export const MAP_ZOOM = Number(process.env.NEXT_PUBLIC_MAP_ZOOM)
export const MAP_ATTRIBUTION = process.env.NEXT_PUBLIC_MAP_ATTRIBUTION!
