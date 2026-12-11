import { OrganismGroup } from '@/shared/enums/organism-group'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'

export const ORGANISM_GROUP_MESSAGE_KEYS = {
  [OrganismGroup.LICHENS]: {
    name: BioIndicationMessageKey.LICHENS,
    legend: BioIndicationMessageKey.LICHEN_LEGEND,
  },
  [OrganismGroup.MOSSES]: {
    name: BioIndicationMessageKey.MOSSES,
    legend: BioIndicationMessageKey.MOSS_LEGEND,
  },
}
