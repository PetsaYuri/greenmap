'use client'

import { useTranslations } from 'next-intl'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { CELL_INDICATOR_MESSAGE_KEYS } from '../constants/cell-indicator-message-keys'
import { CellIndicator } from '../enums/cell-indicator.enum'
import type { IndicatorSwitcherProps } from './interfaces/indicator-switcher-props.interface'

export function IndicatorSwitcher({
  indicator,
  onIndicatorChange,
}: IndicatorSwitcherProps) {
  const translate = useTranslations(TranslationNamespace.CELL)

  return (
    <label className="flex flex-col gap-1 text-base text-gray-900">
      <span className="font-semibold">
        {translate(CellMessageKey.INDICATOR_LABEL)}
      </span>
      <select
        value={indicator}
        onChange={(event) =>
          onIndicatorChange(event.target.value as CellIndicator)
        }
        className="rounded border border-gray-300 bg-white px-2 py-1"
      >
        {Object.values(CellIndicator).map((cellIndicator) => (
          <option key={cellIndicator} value={cellIndicator}>
            {translate(CELL_INDICATOR_MESSAGE_KEYS[cellIndicator].name)}
          </option>
        ))}
      </select>
    </label>
  )
}
