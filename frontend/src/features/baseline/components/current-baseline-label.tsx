'use client'

import { useTranslations } from 'next-intl'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { CurrentBaselineLabelProps } from './interfaces/current-baseline-label-props.interface'

export function CurrentBaselineLabel({ version }: CurrentBaselineLabelProps) {
  const translate = useTranslations(TranslationNamespace.MAP)

  return (
    <p className="border-t border-gray-200 pt-2 text-sm text-gray-600">
      {translate(MapMessageKey.CURRENT_BASELINE, { version })}
    </p>
  )
}
