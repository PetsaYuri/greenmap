import type { PointLocation } from '../../interfaces/point-location.interface'

export interface LocationMapProps {
  location: PointLocation | null
  deviceLocation: PointLocation | null
  onSelect: (location: PointLocation) => void
}
