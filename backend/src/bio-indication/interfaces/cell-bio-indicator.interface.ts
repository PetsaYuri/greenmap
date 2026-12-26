import type { OrganismGroup } from '../../shared/enums/organism-group.js'

export interface CellBioIndicator {
  cellId: number
  organismGroup: OrganismGroup
  treeCount: number
  median: number
}
