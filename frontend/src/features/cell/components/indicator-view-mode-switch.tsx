'use client'

import { useTranslations } from 'next-intl'
import { CellMessageKey } from '@/utils/i18n/enums/cell-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { IndicatorViewMode } from '../enums/indicator-view-mode.enum'
import type { IndicatorViewModeSwitchProps } from './interfaces/indicator-view-mode-switch-props.interface'

const VIEW_MODE_MESSAGE_KEYS = {
  [IndicatorViewMode.CURRENT]: CellMessageKey.VIEW_MODE_CURRENT,
  [IndicatorViewMode.FORECAST]: CellMessageKey.VIEW_MODE_FORECAST,
} as const

export function IndicatorViewModeSwitch({
  viewMode,
  onViewModeChange,
}: IndicatorViewModeSwitchProps) {
  const translate = useTranslations(TranslationNamespace.CELL)

  return (
    <div className="flex flex-col gap-1 text-base text-gray-900">
      <span className="font-semibold">
        {translate(CellMessageKey.VIEW_MODE_LABEL)}
      </span>
      <div className="grid grid-cols-2 overflow-hidden rounded border border-gray-300">
        {Object.values(IndicatorViewMode).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={mode === viewMode}
            onClick={() => onViewModeChange(mode)}
            className={
              mode === viewMode
                ? 'bg-green-700 px-2 py-1 text-white'
                : 'bg-white px-2 py-1 hover:bg-gray-100'
            }
          >
            {translate(VIEW_MODE_MESSAGE_KEYS[mode])}
          </button>
        ))}
      </div>
    </div>
  )
}
