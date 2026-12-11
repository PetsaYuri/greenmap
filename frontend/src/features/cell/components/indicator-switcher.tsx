'use client'

import { useTranslations } from 'next-intl'
import { AIR_POLLUTANT_MESSAGE_KEYS } from '@/features/air-quality/constants/air-pollutant-message-keys'
import { AirPollutant } from '@/features/air-quality/enums/air-pollutant.enum'
import { ORGANISM_GROUP_MESSAGE_KEYS } from '@/features/bio-indication/constants/organism-group-message-keys'
import { OrganismGroup } from '@/shared/enums/organism-group'
import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { CELL_INDICATOR_MESSAGE_KEYS } from '../constants/cell-indicator-message-keys'
import { CellIndicator } from '../enums/cell-indicator.enum'
import type { IndicatorSwitcherProps } from './interfaces/indicator-switcher-props.interface'

export function IndicatorSwitcher({
  indicator,
  pollutant,
  organismGroup,
  onIndicatorChange,
  onPollutantChange,
  onOrganismGroupChange,
}: IndicatorSwitcherProps) {
  const translate = useTranslations(TranslationNamespace.CELL)
  const translateAirQuality = useTranslations(TranslationNamespace.AIR_QUALITY)
  const translateBio = useTranslations(TranslationNamespace.BIO_INDICATION)

  const select = (value: string) => {
    const selectedPollutant =
      Object.values(AirPollutant).find((item) => item === value) ?? null
    const selectedOrganismGroup =
      Object.values(OrganismGroup).find((item) => item === value) ?? null

    onPollutantChange?.(selectedPollutant)
    onOrganismGroupChange?.(selectedOrganismGroup)

    if (!selectedPollutant && !selectedOrganismGroup) {
      onIndicatorChange(value as CellIndicator)
    }
  }

  return (
    <label className="flex flex-col gap-1 text-base text-gray-900">
      <span className="font-semibold">
        {translate(CellMessageKey.INDICATOR_LABEL)}
      </span>
      <select
        value={pollutant ?? organismGroup ?? indicator}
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
        {onOrganismGroupChange && (
          <optgroup
            label={translateBio(BioIndicationMessageKey.INDICATOR_GROUP)}
          >
            {Object.values(OrganismGroup).map((group) => (
              <option key={group} value={group}>
                {translateBio(ORGANISM_GROUP_MESSAGE_KEYS[group].name)}
              </option>
            ))}
          </optgroup>
        )}
      </select>
    </label>
  )
}
