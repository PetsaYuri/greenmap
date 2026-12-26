import {
  STABILITY_MAX_ERROR_PERCENT,
  STABILITY_PERCENTILE,
  STABILITY_RANDOM_SEED,
  STABILITY_SAMPLE_SHARES,
} from '../constants/stability-check.js'
import type { StabilityTree } from '../interfaces/stability-tree.interface.js'
import { createSeededRandom } from './create-seeded-random.js'
import { getMedianError } from './get-median-error.js'
import { getPercentile } from './get-percentile.js'
import { getSampleErrors } from './get-sample-errors.js'

const formatNumber = (value: number) => value.toFixed(1).replace('.', ',')

export function formatStabilityReport(
  trees: StabilityTree[],
  plannedTrees: number,
): string | null {
  const cells = [...new Set(trees.map(({ cellCode }) => cellCode))]
    .map((cellCode) => {
      const cellTrees = trees.filter((tree) => tree.cellCode === cellCode)
      const values = cellTrees.map(({ value }) => value)

      return { cellCode, trees: cellTrees, median: getPercentile(values, 0.5) }
    })
    .filter((cell) => cell.trees.length >= plannedTrees && cell.median > 0)

  if (cells.length === 0) {
    return null
  }

  const random = createSeededRandom(STABILITY_RANDOM_SEED)
  const shareRows = STABILITY_SAMPLE_SHARES.map((share) => {
    const errors = cells.flatMap((cell) =>
      getSampleErrors(
        cell.trees.map(({ value }) => value),
        cell.median,
        share,
        random,
      ),
    )
    const highError = getPercentile(errors, STABILITY_PERCENTILE)
    const isStable = highError <= STABILITY_MAX_ERROR_PERCENT

    return `| ${formatNumber(share)} | ${formatNumber(getPercentile(errors, 0.5))} | ${formatNumber(highError)} | ${isStable ? 'так' : 'ні'} |`
  })

  const omissionRows = cells.flatMap((cell) => {
    const parts = [
      ...[...new Set(cell.trees.map(({ species }) => species))].map(
        (species) => ({
          name: `порода «${species}»`,
          isLeftOut: (tree: StabilityTree) => tree.species === species,
        }),
      ),
      { name: 'північна половина', isLeftOut: (t: StabilityTree) => t.isNorth },
      {
        name: 'південна половина',
        isLeftOut: (t: StabilityTree) => !t.isNorth,
      },
      { name: 'східна половина', isLeftOut: (t: StabilityTree) => t.isEast },
      { name: 'західна половина', isLeftOut: (t: StabilityTree) => !t.isEast },
    ]

    return parts.flatMap(({ name, isLeftOut }) => {
      const kept = cell.trees.filter((tree) => !isLeftOut(tree))

      if (kept.length === 0 || kept.length === cell.trees.length) {
        return []
      }

      const error = getMedianError(
        kept.map(({ value }) => value),
        cell.median,
      )

      return [
        `| ${cell.cellCode} | ${name} | ${cell.trees.length - kept.length} з ${cell.trees.length} | ${formatNumber(error)} |`,
      ]
    })
  })

  return [
    `Комірок: ${cells.length}, дерев: ${cells.reduce((total, cell) => total + cell.trees.length, 0)}`,
    '',
    '| Частка вибірки r | Медіана ε, % | 95-й перцентиль ε, % | Оцінка стійка |',
    '|---|---|---|---|',
    ...shareRows,
    '',
    '| Комірка | Вилучено | Дерев вилучено | ε, % |',
    '|---|---|---|---|',
    ...omissionRows,
  ].join('\n')
}
