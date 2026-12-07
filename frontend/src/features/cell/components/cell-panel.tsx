'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { CELL_INDICATOR_MESSAGE_KEYS } from '../constants/cell-indicator-message-keys'
import { CellIndicator } from '../enums/cell-indicator.enum'
import type { CellPanelProps } from './interfaces/cell-panel-props.interface'

export function CellPanel({ cell, onClose }: CellPanelProps) {
  const translate = useTranslations(TranslationNamespace.CELL)
  const format = useFormatter()
  const { inspire_code, area_square_meters, indicators } = cell.properties

  const formatArea = (value: number) =>
    translate(CellMessageKey.VALUE_WITH_UNIT, {
      value: format.number(value),
      unit: translate(CellMessageKey.UNIT_SQUARE_METERS),
    })

  return (
    <section className="w-72 rounded bg-white p-3 text-sm text-gray-900 shadow">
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

      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        {Object.values(CellIndicator).map((indicator) => {
          const messageKeys = CELL_INDICATOR_MESSAGE_KEYS[indicator]
          const value = indicators?.[indicator] ?? null

          return (
            <div key={indicator} className="contents">
              <dt>{translate(messageKeys.name)}</dt>
              <dd className="text-right font-medium">
                {value === null
                  ? translate(CellMessageKey.NO_DATA)
                  : translate(CellMessageKey.VALUE_WITH_UNIT, {
                      value: format.number(value, INDICATOR_NUMBER_FORMAT),
                      unit: translate(messageKeys.unit),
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
