'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { CELL_INDICATOR_MESSAGE_KEYS } from '@/features/cell/constants/cell-indicator-message-keys'
import { getChangeClassName } from '@/features/cell/utils/get-change-class-name'
import { INDICATOR_CHANGE_NUMBER_FORMAT } from '@/utils/constants/indicator-change-number-format'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ScenarioCellTableProps } from './interfaces/scenario-cell-table-props.interface'

export function ScenarioCellTable({
  results,
  indicator,
  selectedCellId,
  onCellSelect,
}: ScenarioCellTableProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const translateCell = useTranslations(TranslationNamespace.CELL)
  const format = useFormatter()
  const messageKeys = CELL_INDICATOR_MESSAGE_KEYS[indicator]
  const filteredResults = results.filter(
    (result) =>
      (result[indicator].delta ?? 0) !== 0 ||
      result.new_green_area_square_meters > 0 ||
      result.replaced_green_area_square_meters > 0,
  )

  const formatValue = (value: number | null) =>
    value === null
      ? translateCell(CellMessageKey.NO_DATA)
      : format.number(value, INDICATOR_NUMBER_FORMAT)

  const formatChange = (delta: number | null, error: number | null) => {
    if (delta === null) {
      return translateCell(CellMessageKey.NO_DATA)
    }

    const change = format.number(delta, INDICATOR_CHANGE_NUMBER_FORMAT)

    return error === null
      ? change
      : translateCell(CellMessageKey.CHANGE_WITH_ERROR, {
          change,
          error: format.number(error, INDICATOR_NUMBER_FORMAT),
        })
  }

  return (
    <div>
      <h3 className="mb-1 font-semibold">
        {translate(ScenarioMessageKey.CELLS_TITLE, {
          indicator: translateCell(CellMessageKey.INDICATOR_TITLE, {
            name: translateCell(messageKeys.name),
            unit: translateCell(messageKeys.unit),
          }),
        })}
      </h3>
      <table className="w-full text-right">
        <thead>
          <tr className="border-b border-gray-200 text-gray-600">
            <th className="py-1 text-left font-medium">
              {translate(ScenarioMessageKey.COLUMN_CELL)}
            </th>
            {[
              ScenarioMessageKey.COLUMN_CURRENT,
              ScenarioMessageKey.COLUMN_FORECAST,
              ScenarioMessageKey.COLUMN_CHANGE,
              ScenarioMessageKey.COLUMN_NEW_GREEN_AREA,
              ScenarioMessageKey.COLUMN_REPLACED_GREEN_AREA,
            ].map((messageKey) => (
              <th key={messageKey} className="py-1 pl-3 font-medium">
                {translate(messageKey)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredResults.map((result) => {
            const { current, forecast, delta, error } = result[indicator]

            return (
              <tr
                key={result.id}
                onClick={() => onCellSelect(result.id)}
                className={`cursor-pointer border-b border-gray-100 ${result.id === selectedCellId ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
              >
                <td className="py-1 text-left">
                  <button
                    type="button"
                    aria-pressed={result.id === selectedCellId}
                    className="underline"
                  >
                    {result.inspire_code}
                  </button>
                </td>
                <td className="py-1 pl-3">{formatValue(current)}</td>
                <td className="py-1 pl-3">{formatValue(forecast)}</td>
                <td
                  className={`py-1 pl-3 ${delta === null ? '' : getChangeClassName(delta)}`}
                >
                  {formatChange(delta, error)}
                </td>
                <td className="py-1 pl-3">
                  {format.number(result.new_green_area_square_meters)}
                </td>
                <td className="py-1 pl-3">
                  {format.number(result.replaced_green_area_square_meters)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
