import type { Polygon } from 'geojson'
import type { AgeCategory } from '../enums/age-category.js'
import type { GreenType } from '../enums/green-type.js'

export interface CreateGreenAreaRequest {
  geometry: Polygon
  name: string
  type: GreenType
  crown_share?: number | null
  age: AgeCategory
}
