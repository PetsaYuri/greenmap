'use client'

import { useTranslations } from 'next-intl'
import { AIR_POLLUTANT_MESSAGE_KEYS } from '@/features/air-quality/constants/air-pollutant-message-keys'
import { AirPollutant } from '@/features/air-quality/enums/air-pollutant.enum'
import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { CELL_INDICATOR_MESSAGE_KEYS } from '../constants/cell-indicator-message-keys'
import { CellIndicator } from '../enums/cell-indicator.enum'
import type { IndicatorSwitcherProps } from './interfaces/indicator-switcher-props.interface'

export function IndicatorSwitcher({
  indicator,
  pollutant,
  onIndicatorChange,
  onPollutantChange,
}: IndicatorSwitcherProps) {
  const translate = useTranslations(TranslationNamespace.CELL)
  const translateAirQuality = useTranslations(TranslationNamespace.AIR_QUALITY)

  const select = (value: string) => {
    const selectedPollutant =
      Object.values(AirPollutant).find((item) => item === value) ?? null

    onPollutantChange?.(selectedPollutant)

    if (!selectedPollutant) {
      onIndicatorChange(value as CellIndicator)
    }
  }

  return (
    <label className="flex flex-col gap-1 text-base text-gray-900">
      <span className="font-semibold">
        {translate(CellMessageKey.INDICATOR_LABEL)}
      </span>
      <select
        value={pollutant ?? indicator}
        onChange={(event) => select(event.target.value)}
        className="rounded border border-gray-300 bg-white px-2 py-1"
      >
        {Object.values(CellIndicator).map((cellIndicator) => (
          <option key={cellIndicator} value={cellIndicator}>
            {translate(CELL_INDICATOR_MESSAGE_KEYS[cellIndicator].name)}
          </option>
        ))}
        {onPollutantChange && (
          <optgroup label={translateAirQuality(AirQualityMessageKey.TITLE)}>
            {Object.values(AirPollutant).map((airPollutant) => (
              <option key={airPollutant} value={airPollutant}>
                {translateAirQuality(AIR_POLLUTANT_MESSAGE_KEYS[airPollutant])}
              </option>
            ))}
          </optgroup>
        )}
      </select>
    </label>
  )
}
