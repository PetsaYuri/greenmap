import type { OsmType } from '../enums/osm-type.enum.js'

export interface OsmFeatureProperties {
  '@type': OsmType
  '@id': number
  [tag: string]: string | number
}
