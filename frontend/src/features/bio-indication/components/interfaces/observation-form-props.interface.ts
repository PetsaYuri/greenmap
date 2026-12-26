import type { TreeSpecies } from '@/shared/interfaces/tree-species.interface'

export interface ObservationFormProps {
  treeSpecies: TreeSpecies[]
  onSaved: () => void
}
