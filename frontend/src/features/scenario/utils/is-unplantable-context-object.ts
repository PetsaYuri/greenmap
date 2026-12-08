import { PLANTABLE_ROAD_KINDS } from '@/shared/constants/plantable-road-kinds'
import { UNPLANTABLE_CONTEXT_CATEGORIES } from '@/shared/constants/unplantable-context-categories'
import { ContextCategory } from '@/shared/enums/context-category'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'

export function isUnplantableContextObject({
  category,
  kind,
}: ContextObjectProperties): boolean {
  return (
    UNPLANTABLE_CONTEXT_CATEGORIES.includes(category) ||
    (category === ContextCategory.ROAD && !PLANTABLE_ROAD_KINDS.includes(kind))
  )
}
