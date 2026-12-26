'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { CircleMarker, Popup } from 'react-leaflet'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { AirQualityMessageKey } from '@/utils/i18n/enums/air-quality-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import '../styles/air-quality.css'
import type { AirStationLayerProps } from './interfaces/air-station-layer-props.interface'

const PARTICLES = [
  ['pm1', AirQualityMessageKey.PM1],
  ['pm25', AirQualityMessageKey.PM25],
  ['pm10', AirQualityMessageKey.PM10],
] as const

export function AirStationLayer({
  stations,
  arePopupsDisabled,
}: AirStationLayerProps) {
  const translate = useTranslations(TranslationNamespace.AIR_QUALITY)
  const format = useFormatter()

  return stations.map(
    ({ id, name, latitude, longitude, latest_measurement: measurement }) => (
      <CircleMarker
        key={id}
        center={[latitude, longitude]}
        radius={7}
        pane="markerPane"
        className="air-station"
      >
        {!arePopupsDisabled && (
          <Popup>
            <div className="text-sm text-gray-900">
              <div className="mb-1 font-semibold">
                {translate(AirQualityMessageKey.STATION_TITLE, { name })}
              </div>
              {measurement ? (
                <>
                  {PARTICLES.map(([particle, messageKey]) => {
                    const concentration = measurement[particle]

                    return (
                      <div key={particle}>
                        {translate(messageKey)}:{' '}
                        {concentration === null
                          ? translate(AirQualityMessageKey.NO_DATA)
                          : translate(AirQualityMessageKey.CONCENTRATION, {
                              value: format.number(
                                concentration,
                                INDICATOR_NUMBER_FORMAT,
                              ),
                            })}
                      </div>
                    )
                  })}
                  <div className="mt-1 text-gray-600">
                    {translate(AirQualityMessageKey.MEASURED_AT, {
                      time: format.dateTime(new Date(measurement.measured_at), {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      }),
                    })}
                  </div>
                </>
              ) : (
                <div>{translate(AirQualityMessageKey.NO_DATA)}</div>
              )}
              <div className="mt-1 text-xs text-gray-600">
                {translate(AirQualityMessageKey.SOURCE)}
              </div>
            </div>
          </Popup>
        )}
      </CircleMarker>
    ),
  )
}
