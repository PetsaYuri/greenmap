'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import '../styles/cell.css'
import { CELL_INDICATOR_MESSAGE_KEYS } from '../constants/cell-indicator-message-keys'
import { getIndicatorRanges } from '../utils/get-indicator-ranges'
import type { IndicatorLegendProps } from './interfaces/indicator-legend-props.interface'

const LEGEND_NUMBER_FORMAT = { maximumFractionDigits: 2 }

export function IndicatorLegend({ indicator, maxValue }: IndicatorLegendProps) {
  const translate = useTranslations(TranslationNamespace.CELL)
  const format = useFormatter()
  const messageKeys = CELL_INDICATOR_MESSAGE_KEYS[indicator]

  return (
    <div className="text-base text-gray-900">
      <div className="mb-1 font-semibold">
        {translate(CellMessageKey.INDICATOR_TITLE, {
          name: translate(messageKeys.name),
          unit: translate(messageKeys.unit),
        })}
      </div>
      <ul className="flex flex-col gap-1">
        {getIndicatorRanges(maxValue, indicator).map(([from, to], index) => (
          <li key={index} className="flex items-center gap-2">
            <span
              className={`cell-swatch cell-swatch-class-${index} h-4 w-6 rounded-sm`}
            />
            {format.number(from, LEGEND_NUMBER_FORMAT)} –{' '}
            {format.number(to, LEGEND_NUMBER_FORMAT)}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span className="cell-swatch cell-swatch-no-data h-4 w-6 rounded-sm" />
          {translate(CellMessageKey.NO_DATA)}
        </li>
      </ul>
    </div>
  )
}
