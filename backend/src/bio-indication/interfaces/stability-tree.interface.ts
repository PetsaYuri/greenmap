import type { OrganismGroup } from '../../shared/enums/organism-group.js'

export interface StabilityTree {
  cellCode: string
  organismGroup: OrganismGroup
  species: string
  value: number
  isNorth: boolean
  isEast: boolean
}
