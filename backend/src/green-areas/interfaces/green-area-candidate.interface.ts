import type { MultiPolygon } from 'geojson'
import type { OsmType } from '../../utils/osm/enums/osm-type.enum.js'
import type { GreenType } from '../../shared/enums/green-type.js'

export interface GreenAreaCandidate {
  osmType: OsmType
  osmId: number
  osmName: string | null
  type: GreenType
  areaBoundary: MultiPolygon
}
