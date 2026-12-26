import { AgeCategory } from '@/shared/enums/age-category'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'

export const AGE_CATEGORY_MESSAGE_KEYS: Record<
  AgeCategory,
  ScenarioMessageKey
> = {
  [AgeCategory.YOUNG]: ScenarioMessageKey.AGE_YOUNG,
  [AgeCategory.MATURE]: ScenarioMessageKey.AGE_MATURE,
}
