import type { ObservationStatus } from '../enums/observation-status.js'

export interface ReviewObservationRequest {
  status: ObservationStatus
  rejection_reason?: string
  tree_species_id?: number
  lichen_species?: { name: string; squares: number }[]
  moss_squares?: number
}
