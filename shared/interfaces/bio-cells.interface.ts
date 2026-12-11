import type { BarkGroup } from '../enums/bark-group.js'
import type { OrganismGroup } from '../enums/organism-group.js'

export type BioCell = { id: number } & Record<
  `${OrganismGroup}`,
  { value: number | null; tree_count: number } | null
>

export interface BioCells {
  bark_group: `${BarkGroup}`
  min_trees: number
  cells: BioCell[]
}
