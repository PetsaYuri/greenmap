import { GreenType } from '@/shared/enums/green-type'
import { GreenAreaMessageKey } from '@/utils/i18n/enums/green-area-message-key.enum'

export const GREEN_TYPE_MESSAGE_KEYS: Record<GreenType, GreenAreaMessageKey> = {
  [GreenType.PARK]: GreenAreaMessageKey.TYPE_PARK,
  [GreenType.SQUARE]: GreenAreaMessageKey.TYPE_SQUARE,
  [GreenType.FOREST]: GreenAreaMessageKey.TYPE_FOREST,
  [GreenType.LAWN]: GreenAreaMessageKey.TYPE_LAWN,
}
