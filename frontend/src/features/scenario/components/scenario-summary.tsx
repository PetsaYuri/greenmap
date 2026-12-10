'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { CELL_INDICATOR_MESSAGE_KEYS } from '@/features/cell/constants/cell-indicator-message-keys'
import { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import { INDICATOR_CHANGE_NUMBER_FORMAT } from '@/utils/constants/indicator-change-number-format'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { EFFICIENCY_UNIT_MESSAGE_KEYS } from '../constants/efficiency-unit-message-keys'
import type { ScenarioSummaryProps } from './interfaces/scenario-summary-props.interface'
import { PrecisionBadge } from './precision-badge'

export function ScenarioSummary({ summary }: ScenarioSummaryProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const translateCell = useTranslations(TranslationNamespace.CELL)
  const format = useFormatter()

  const formatChange = (value: number) =>
    format.number(value, INDICATOR_CHANGE_NUMBER_FORMAT)

  const formatAreaChange = (value: number) =>
    translateCell(CellMessageKey.VALUE_WITH_UNIT, {
      value: formatChange(value),
      unit: translateCell(CellMessageKey.UNIT_SQUARE_METERS),
    })

  const formatMassChange = (
    indicator: CellIndicator.CO2_ABSORPTION | CellIndicator.POLLUTANT_REMOVAL,
    delta: number,
  ) =>
    translateCell(CellMessageKey.VALUE_WITH_UNIT, {
      value: translateCell(CellMessageKey.CHANGE_WITH_ERROR, {
        change: formatChange(delta),
        error: format.number(
          summary.precision[indicator].uncertainty * Math.abs(delta),
          INDICATOR_NUMBER_FORMAT,
        ),
      }),
      unit: translateCell(CellMessageKey.UNIT_TONNES_PER_YEAR),
    })

  const totals: Record<CellIndicator, string> = {
    [CellIndicator.GREENING_SHARE]: formatAreaChange(
      summary.new_green_area_square_meters,
    ),
    [CellIndicator.CROWN_COVER]: formatAreaChange(
      summary.new_crown_area_square_meters,
    ),
    [CellIndicator.ACCESS_SHARE]: translate(
      ScenarioMessageKey.TOTAL_BUILDINGS,
      {
        count: summary.buildings_gaining_access,
        value: formatChange(summary.buildings_gaining_access),
      },
    ),
    [CellIndicator.COOLING]: '—',
    [CellIndicator.CO2_ABSORPTION]: formatMassChange(
      CellIndicator.CO2_ABSORPTION,
      summary.co2_absorption_delta,
    ),
    [CellIndicator.POLLUTANT_REMOVAL]: formatMassChange(
      CellIndicator.POLLUTANT_REMOVAL,
      summary.pollutant_removal_delta,
    ),
  }

  return (
    <div className="flex flex-col gap-3">
      <dl className="flex justify-between gap-3">
        <dt>{translate(ScenarioMessageKey.SUMMARY_PLANTING_AREA)}</dt>
        <dd className="font-medium">
          {translate(ScenarioMessageKey.AREA_SQUARE_METERS, {
            value: summary.planting_area_square_meters,
          })}
        </dd>
      </dl>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-600">
            <th className="py-1 font-medium">
              {translate(ScenarioMessageKey.COLUMN_INDICATOR)}
            </th>
            <th className="py-1 pl-3 text-right font-medium">
              {translate(ScenarioMessageKey.COLUMN_TOTAL)}
            </th>
            <th className="py-1 pl-3 text-right font-medium">
              {translate(ScenarioMessageKey.COLUMN_EFFICIENCY)}
            </th>
            <th className="py-1 pl-3 text-right font-medium">
              {translate(ScenarioMessageKey.COLUMN_PRECISION)}
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.values(CellIndicator).map((indicator) => (
            <tr key={indicator} className="border-b border-gray-100">
              <td className="py-1">
                {translateCell(CELL_INDICATOR_MESSAGE_KEYS[indicator].name)}
              </td>
              <td className="py-1 pl-3 text-right font-medium">
                {totals[indicator]}
              </td>
              <td className="py-1 pl-3 text-right">
                {translateCell(CellMessageKey.VALUE_WITH_UNIT, {
                  value: format.number(
                    summary.efficiency[indicator],
                    INDICATOR_NUMBER_FORMAT,
                  ),
                  unit: translate(EFFICIENCY_UNIT_MESSAGE_KEYS[indicator]),
                })}
              </td>
              <td className="py-1 pl-3 text-right">
                {summary.efficiency[indicator] === 0 ? (
                  '—'
                ) : (
                  <PrecisionBadge precision={summary.precision[indicator]} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
