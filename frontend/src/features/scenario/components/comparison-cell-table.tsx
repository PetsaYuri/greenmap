'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { getChangeClassName } from '@/features/cell/utils/get-change-class-name'
import { INDICATOR_CHANGE_NUMBER_FORMAT } from '@/utils/constants/indicator-change-number-format'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ComparisonCellTableProps } from './interfaces/comparison-cell-table-props.interface'

export function ComparisonCellTable({
  cells,
  firstName,
  secondName,
}: ComparisonCellTableProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const translateCell = useTranslations(TranslationNamespace.CELL)
  const format = useFormatter()

  const formatChange = (value: number | null) =>
    value === null
      ? translateCell(CellMessageKey.NO_DATA)
      : format.number(value, INDICATOR_CHANGE_NUMBER_FORMAT)

  return (
    <table className="w-full text-right">
      <thead>
        <tr className="border-b border-gray-200 text-gray-600">
          <th className="py-1 text-left font-medium">
            {translate(ScenarioMessageKey.COLUMN_CELL)}
          </th>
          <th className="break-words py-1 pl-3 font-medium">{firstName}</th>
          <th className="break-words py-1 pl-3 font-medium">{secondName}</th>
          <th className="py-1 pl-3 font-medium">
            {translate(ScenarioMessageKey.COLUMN_DIFFERENCE)}
          </th>
        </tr>
      </thead>
      <tbody>
        {cells.map(
          ({ id, inspireCode, firstChange, secondChange, difference }) => (
            <tr key={id} className="border-b border-gray-100">
              <td className="py-1 text-left">{inspireCode}</td>
              <td className="py-1 pl-3">{formatChange(firstChange)}</td>
              <td className="py-1 pl-3">{formatChange(secondChange)}</td>
              <td
                className={`py-1 pl-3 font-medium ${difference === null ? '' : getChangeClassName(difference)}`}
              >
                {formatChange(difference)}
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  )
}
