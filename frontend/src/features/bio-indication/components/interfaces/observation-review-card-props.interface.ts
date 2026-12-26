import type { ReviewObservation } from '@/shared/interfaces/review-observation.interface'
import type { TreeSpecies } from '@/shared/interfaces/tree-species.interface'

export interface ObservationReviewCardProps {
  observation: ReviewObservation
  treeSpecies: TreeSpecies[]
  onReviewed: () => void
}
