import type { LineString, MultiPolygon } from 'geojson'
import type { ContextCategory } from '../../shared/enums/context-category.js'
import type { OsmType } from '../../utils/osm/enums/osm-type.enum.js'

export interface ContextCandidate {
  osmType: OsmType
  osmId: number
  category: ContextCategory
  kind: string
  geometry: MultiPolygon | LineString
  bufferMeters: number
}
