'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { AIR_POLLUTANT_MESSAGE_KEYS } from '../constants/air-pollutant-message-keys'
import { AIR_QUALITY_PERIOD_MESSAGE_KEYS } from '../constants/air-quality-period-message-keys'
import { AirPollutant } from '../enums/air-pollutant.enum'
import type { AirQualityDetailsProps } from './interfaces/air-quality-details-props.interface'

export function AirQualityDetails({ cell, period }: AirQualityDetailsProps) {
  const translate = useTranslations(TranslationNamespace.AIR_QUALITY)
  const format = useFormatter()

  return (
    <div className="mt-3 border-t border-gray-200 pt-2">
      <h3 className="font-semibold">
        {translate(AirQualityMessageKey.TITLE)},{' '}
        {translate(AIR_QUALITY_PERIOD_MESSAGE_KEYS[period]).toLowerCase()}
      </h3>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        {Object.values(AirPollutant).map((pollutant) => {
          const measured = cell?.[pollutant] ?? null

          return (
            <div key={pollutant} className="contents">
              <dt>{translate(AIR_POLLUTANT_MESSAGE_KEYS[pollutant])}</dt>
              <dd className="text-right">
                <div className="font-medium">
                  {measured
                    ? translate(AirQualityMessageKey.CONCENTRATION, {
                        value: format.number(
                          measured.value,
                          INDICATOR_NUMBER_FORMAT,
                        ),
                      })
                    : translate(AirQualityMessageKey.NO_DATA)}
                </div>
                {measured && measured.who_ratio !== null && (
                  <div className="text-sm text-gray-600">
                    {translate(AirQualityMessageKey.WHO_RATIO, {
                      ratio: format.number(
                        measured.who_ratio,
                        INDICATOR_NUMBER_FORMAT,
                      ),
                    })}
                  </div>
                )}
              </dd>
            </div>
          )
        })}
      </dl>
      <p className="mt-1 text-xs text-gray-600">
        {translate(AirQualityMessageKey.SOURCE)}
      </p>
    </div>
  )
}
