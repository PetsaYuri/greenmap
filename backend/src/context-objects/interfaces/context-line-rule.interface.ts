import type { ContextCategory } from '../../shared/enums/context-category.js'

export interface ContextLineRule {
  category: ContextCategory
  widthMeters: number
}
