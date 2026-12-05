import type { Feature, MultiPolygon } from 'geojson'
import type { City } from '@/shared/interfaces/city.interface'

export interface CityBoundaryLayerProps {
  city: Feature<MultiPolygon, City>
}
