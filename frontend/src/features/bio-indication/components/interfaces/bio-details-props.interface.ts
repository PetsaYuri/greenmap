import type { BarkGroup } from '@/shared/enums/bark-group'
import type { BioCells } from '@/shared/interfaces/bio-cells.interface'

export interface BioDetailsProps {
  cellId: number
  barkGroup: BarkGroup
  bioCells: BioCells | null
}
