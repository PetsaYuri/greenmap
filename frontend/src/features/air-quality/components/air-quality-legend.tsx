'use client'

import { useTranslations } from 'next-intl'
import '@/features/cell/styles/cell.css'
import { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { AIR_CLASS_BOUNDARIES } from '../constants/air-class-boundaries'
import { AIR_POLLUTANT_MESSAGE_KEYS } from '../constants/air-pollutant-message-keys'
import { AIR_QUALITY_PERIOD_MESSAGE_KEYS } from '../constants/air-quality-period-message-keys'
import '../styles/air-quality.css'
import type { AirQualityLegendProps } from './interfaces/air-quality-legend-props.interface'

export function AirQualityLegend({
  pollutant,
  period,
  onPeriodChange,
}: AirQualityLegendProps) {
  const translate = useTranslations(TranslationNamespace.AIR_QUALITY)
  const boundaries = AIR_CLASS_BOUNDARIES[pollutant]

  return (
    <div className="flex flex-col gap-2 text-base text-gray-900">
      <label className="flex flex-col gap-1">
        <span className="font-semibold">
          {translate(AirQualityMessageKey.PERIOD_LABEL)}
        </span>
        <select
          value={period}
          onChange={(event) =>
            onPeriodChange(event.target.value as AirQualityPeriod)
          }
          className="rounded border border-gray-300 bg-white px-2 py-1"
        >
          {Object.values(AirQualityPeriod).map((airQualityPeriod) => (
            <option key={airQualityPeriod} value={airQualityPeriod}>
              {translate(AIR_QUALITY_PERIOD_MESSAGE_KEYS[airQualityPeriod])}
            </option>
          ))}
        </select>
      </label>

      <div>
        <div className="mb-1 font-semibold">
          {translate(AirQualityMessageKey.LEGEND_TITLE, {
            name: translate(AIR_POLLUTANT_MESSAGE_KEYS[pollutant]),
          })}
        </div>
        <ul className="flex flex-col gap-1">
          {boundaries.map((boundary, index) => (
            <li key={boundary} className="flex items-center gap-2">
              <span
                className={`cell-swatch air-swatch-class-${index} h-4 w-6 rounded-sm`}
              />
              {index === boundaries.length - 1
                ? `${boundary}+`
                : `${boundary} – ${boundaries[index + 1]}`}
            </li>
          ))}
          <li className="flex items-center gap-2">
            <span className="cell-swatch cell-swatch-no-data h-4 w-6 rounded-sm" />
            {translate(AirQualityMessageKey.NO_DATA)}
          </li>
        </ul>
      </div>

      <p className="text-xs text-gray-600">
        {translate(AirQualityMessageKey.SOURCE)}
      </p>
    </div>
  )
}
