import type { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import type { ScenarioCellResult } from '@/shared/interfaces/scenario-cell-result.interface'
import type { ComparedCell } from '../interfaces/compared-cell.interface'

export function toComparedCells(
  first: ScenarioCellResult[],
  second: ScenarioCellResult[],
  indicator: CellIndicator,
): ComparedCell[] {
  const firstResults = new Map(first.map((result) => [result.id, result]))
  const secondResults = new Map(second.map((result) => [result.id, result]))
  const cells = new Map([...firstResults, ...secondResults])

  return [...cells.values()]
    .map(({ id, inspire_code }) => {
      const firstResult = firstResults.get(id)
      const secondResult = secondResults.get(id)
      const firstChange = firstResult ? firstResult[indicator].delta : 0
      const secondChange = secondResult ? secondResult[indicator].delta : 0

      return {
        id,
        inspireCode: inspire_code,
        firstChange,
        secondChange,
        difference:
          firstChange === null || secondChange === null
            ? null
            : firstChange - secondChange,
      }
    })
    .filter(
      ({ firstChange, secondChange }) =>
        firstChange !== 0 || secondChange !== 0,
    )
    .sort((one, other) => one.inspireCode.localeCompare(other.inspireCode))
}
