import type { MultiPolygon } from 'geojson'
import type { OsmType } from '../../utils/osm/enums/osm-type.enum.js'

export interface BuildingCandidate {
  osmType: OsmType
  osmId: number
  areaBoundary: MultiPolygon
}
