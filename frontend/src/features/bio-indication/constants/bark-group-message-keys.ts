import { BarkGroup } from '@/shared/enums/bark-group'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'

export const BARK_GROUP_MESSAGE_KEYS = {
  [BarkGroup.ACIDIC]: BioIndicationMessageKey.BARK_ACIDIC,
  [BarkGroup.SUBNEUTRAL]: BioIndicationMessageKey.BARK_SUBNEUTRAL,
}
