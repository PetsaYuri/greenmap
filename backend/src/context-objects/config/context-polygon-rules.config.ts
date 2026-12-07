import { ContextCategory } from '../../shared/enums/context-category.js'

export const CONTEXT_POLYGON_RULES: Record<
  string,
  Record<string, ContextCategory>
> = {
  natural: {
    water: ContextCategory.WATER,
  },
  amenity: {
    parking: ContextCategory.PARKING,
  },
  landuse: {
    industrial: ContextCategory.OTHER,
    commercial: ContextCategory.OTHER,
    retail: ContextCategory.OTHER,
    cemetery: ContextCategory.OTHER,
    garages: ContextCategory.OTHER,
    construction: ContextCategory.OTHER,
    religious: ContextCategory.OTHER,
  },
}
