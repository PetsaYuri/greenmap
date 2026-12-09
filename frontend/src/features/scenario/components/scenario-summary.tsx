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

  const formatArea = (value: number) =>
    translate(ScenarioMessageKey.AREA_SQUARE_METERS, { value })

  const formatMassChange = (
    indicator: CellIndicator.CO2_ABSORPTION | CellIndicator.POLLUTANT_REMOVAL,
    delta: number,
  ) =>
    translateCell(CellMessageKey.VALUE_WITH_UNIT, {
      value: translateCell(CellMessageKey.CHANGE_WITH_ERROR, {
        change: format.number(delta, INDICATOR_CHANGE_NUMBER_FORMAT),
        error: format.number(
          summary.precision[indicator].uncertainty * Math.abs(delta),
          INDICATOR_NUMBER_FORMAT,
        ),
      }),
      unit: translateCell(CellMessageKey.UNIT_TONNES_PER_YEAR),
    })

  const totals = [
    [
      translate(ScenarioMessageKey.SUMMARY_PLANTING_AREA),
      formatArea(summary.planting_area_square_meters),
    ],
    [
      translate(ScenarioMessageKey.SUMMARY_NEW_GREEN_AREA),
      formatArea(summary.new_green_area_square_meters),
    ],
    [
      translate(ScenarioMessageKey.SUMMARY_NEW_CROWN_AREA),
      formatArea(summary.new_crown_area_square_meters),
    ],
    [
      translate(ScenarioMessageKey.SUMMARY_BUILDINGS_GAINING_ACCESS),
      format.number(summary.buildings_gaining_access),
    ],
    [
      translateCell(CellMessageKey.CO2_ABSORPTION),
      formatMassChange(
        CellIndicator.CO2_ABSORPTION,
        summary.co2_absorption_delta,
      ),
    ],
    [
      translateCell(CellMessageKey.POLLUTANT_REMOVAL),
      formatMassChange(
        CellIndicator.POLLUTANT_REMOVAL,
        summary.pollutant_removal_delta,
      ),
    ],
  ]

  return (
    <div className="flex flex-col gap-3">
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        {totals.map(([label, value]) => (
          <div key={label} className="contents">
            <dt>{label}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-600">
            <th className="py-1 font-medium">
              {translate(ScenarioMessageKey.COLUMN_INDICATOR)}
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
                <PrecisionBadge precision={summary.precision[indicator]} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
