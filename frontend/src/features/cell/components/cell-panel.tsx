'use client'

import { useFormatter, useTranslations } from 'next-intl'
import type { IndicatorChange } from '@/shared/interfaces/indicator-change.interface'
import { INDICATOR_CHANGE_NUMBER_FORMAT } from '@/utils/constants/indicator-change-number-format'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { CELL_INDICATOR_MESSAGE_KEYS } from '../constants/cell-indicator-message-keys'
import { CellIndicator } from '../enums/cell-indicator.enum'
import type { CellPanelProps } from './interfaces/cell-panel-props.interface'

export function CellPanel({ cell, result, onClose }: CellPanelProps) {
  const translate = useTranslations(TranslationNamespace.CELL)
  const format = useFormatter()
  const { inspire_code, area_square_meters, indicators } = cell.properties

  const formatArea = (value: number) =>
    translate(CellMessageKey.VALUE_WITH_UNIT, {
      value: format.number(value),
      unit: translate(CellMessageKey.UNIT_SQUARE_METERS),
    })

  const getChangeClassName = (delta: number) =>
    delta > 0 ? 'text-green-700' : delta < 0 ? 'text-red-700' : 'text-gray-600'

  const renderForecast = (
    { current, forecast, delta, error }: IndicatorChange,
    unit: string,
  ) => {
    if (current === null || forecast === null || delta === null) {
      return translate(CellMessageKey.NO_DATA)
    }

    const change = format.number(delta, INDICATOR_CHANGE_NUMBER_FORMAT)

    return (
      <>
        <div>
          {translate(CellMessageKey.FORECAST_VALUE, {
            current: format.number(current, INDICATOR_NUMBER_FORMAT),
            forecast: format.number(forecast, INDICATOR_NUMBER_FORMAT),
            unit,
          })}
        </div>
        <div className={`text-sm ${getChangeClassName(delta)}`}>
          {error === null
            ? change
            : translate(CellMessageKey.CHANGE_WITH_ERROR, {
                change,
                error: format.number(error, INDICATOR_NUMBER_FORMAT),
              })}
        </div>
      </>
    )
  }

  return (
    <section className="w-80 rounded bg-white p-3 text-base text-gray-900 shadow">
      <header className="mb-2 flex items-start justify-between gap-2">
        <div>
          <div className="text-gray-600">
            {translate(CellMessageKey.INSPIRE_CODE)}
          </div>
          <h2 className="font-semibold">{inspire_code}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={translate(CellMessageKey.CLOSE)}
          className="rounded px-2 text-lg leading-none hover:bg-gray-100"
        >
          ×
        </button>
      </header>

      {result && (
        <p className="mb-2 rounded bg-orange-50 px-2 py-1 text-sm text-orange-800">
          {translate(CellMessageKey.FORECAST_HINT)}
        </p>
      )}

      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        {Object.values(CellIndicator).map((indicator) => {
          const messageKeys = CELL_INDICATOR_MESSAGE_KEYS[indicator]
          const unit = translate(messageKeys.unit)
          const value = indicators?.[indicator] ?? null

          return (
            <div key={indicator} className="contents">
              <dt>{translate(messageKeys.name)}</dt>
              <dd className="text-right font-medium">
                {result
                  ? renderForecast(result[indicator], unit)
                  : value === null
                    ? translate(CellMessageKey.NO_DATA)
                    : translate(CellMessageKey.VALUE_WITH_UNIT, {
                        value: format.number(value, INDICATOR_NUMBER_FORMAT),
                        unit,
                      })}
              </dd>
            </div>
          )
        })}
      </dl>

      <dl className="mt-3 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 border-t border-gray-200 pt-2 text-gray-700">
        <dt>{translate(CellMessageKey.CELL_AREA)}</dt>
        <dd className="text-right">{formatArea(area_square_meters)}</dd>

        {indicators && (
          <>
            <dt>{translate(CellMessageKey.GREEN_AREA)}</dt>
            <dd className="text-right">
              {formatArea(indicators.green_area_square_meters)}
            </dd>

            <dt>{translate(CellMessageKey.CROWN_AREA)}</dt>
            <dd className="text-right">
              {formatArea(indicators.crown_area_square_meters)}
            </dd>

            <dt>{translate(CellMessageKey.BUILDINGS_WITH_ACCESS)}</dt>
            <dd className="text-right">
              {translate(CellMessageKey.BUILDINGS_WITH_ACCESS_VALUE, {
                withAccess: indicators.buildings_with_access,
                total: indicators.buildings_total,
              })}
            </dd>
          </>
        )}
      </dl>
    </section>
  )
}
