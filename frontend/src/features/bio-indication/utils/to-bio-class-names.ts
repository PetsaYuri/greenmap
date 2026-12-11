import type { OrganismGroup } from '@/shared/enums/organism-group'
import type { BioCell } from '@/shared/interfaces/bio-cells.interface'
import { BIO_CLASS_BOUNDARIES } from '../constants/bio-class-boundaries'

export function toBioClassNames(
  cells: BioCell[],
  organismGroup: OrganismGroup,
): Map<number, string> {
  const boundaries = BIO_CLASS_BOUNDARIES[organismGroup]

  return new Map(
    cells.flatMap((cell) => {
      const value = cell[organismGroup]?.value ?? null

      if (value === null) {
        return []
      }

      const classIndex = boundaries.findLastIndex(
        (boundary) => value >= boundary,
      )

      return [[cell.id, `bio-class-${classIndex}`]]
    }),
  )
}
