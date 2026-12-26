import type { Polygon } from 'geojson'
import type { AgeCategory } from '../enums/age-category.js'
import type { GreenType } from '../enums/green-type.js'

export interface ScenarioPlanting {
  geometry: Polygon
  type: GreenType
  crown_share?: number | null
  age: AgeCategory
}
