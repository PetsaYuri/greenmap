'use client'

import { useTranslations } from 'next-intl'
import { GreenAreaMessageKey } from '@/utils/i18n/enums/green-area-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { GreenAreaDrawButtonProps } from './interfaces/green-area-draw-button-props.interface'

export function GreenAreaDrawButton({
  isDrawing,
  onStart,
  onStop,
}: GreenAreaDrawButtonProps) {
  const translate = useTranslations(TranslationNamespace.GREEN_AREA)

  return (
    <button
      type="button"
      onClick={isDrawing ? onStop : onStart}
      className="rounded bg-green-700 px-3 py-1 font-medium text-white hover:bg-green-800"
    >
      {translate(
        isDrawing
          ? GreenAreaMessageKey.CANCEL_DRAWING
          : GreenAreaMessageKey.ADD,
      )}
    </button>
  )
}
