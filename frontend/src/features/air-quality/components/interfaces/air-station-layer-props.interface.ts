import type { AirStation } from '@/shared/interfaces/air-station.interface'

export interface AirStationLayerProps {
  stations: AirStation[]
  arePopupsDisabled: boolean
}
