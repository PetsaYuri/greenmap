import type { LichenSpecies } from './lichen-species.interface.js'

export interface ObservationVersion {
  treeSpeciesId: number
  lichenSpecies: LichenSpecies[]
  mossSquares: number | null
  correctedBy: number
  correctedAt: string
}
