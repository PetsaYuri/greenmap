import type { ContextCategory } from '../enums/context-category.js'

export interface ContextObjectProperties {
  id: number
  category: ContextCategory
  kind: string
  osm_type: string
  osm_id: number
  area_square_meters: number
}
