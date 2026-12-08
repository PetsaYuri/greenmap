import type { BBox, Feature, MultiPolygon } from 'geojson'

export interface UnplantableArea {
  feature: Feature<MultiPolygon>
  bbox: BBox
}
