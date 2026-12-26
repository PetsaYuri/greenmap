import type { BaselineVersionEntity } from '../baseline-version.entity.js'

export interface ComputedBaseline {
  baselineVersion: BaselineVersionEntity
  cells: number
  buildings: number
  recalculatedCells: number
}
