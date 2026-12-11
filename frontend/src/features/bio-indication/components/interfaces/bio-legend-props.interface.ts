import type { BarkGroup } from '@/shared/enums/bark-group'
import type { OrganismGroup } from '@/shared/enums/organism-group'

export interface BioLegendProps {
  organismGroup: OrganismGroup
  barkGroup: BarkGroup
  onBarkGroupChange: (barkGroup: BarkGroup) => void
}
