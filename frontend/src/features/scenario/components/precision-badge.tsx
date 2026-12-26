'use client'

import { useTranslations } from 'next-intl'
import { PrecisionLevel } from '@/shared/enums/precision-level'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { PRECISION_LEVEL_MESSAGE_KEYS } from '../constants/precision-level-message-keys'
import type { PrecisionBadgeProps } from './interfaces/precision-badge-props.interface'

const PRECISION_LEVEL_CLASS_NAMES: Record<PrecisionLevel, string> = {
  [PrecisionLevel.HIGH]: 'bg-sky-100 text-sky-800',
  [PrecisionLevel.MEDIUM]: 'bg-amber-100 text-amber-800',
  [PrecisionLevel.LOW]: 'bg-purple-100 text-purple-800',
}

export function PrecisionBadge({
  precision: { level, precision },
}: PrecisionBadgeProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)

  return (
    <span
      className={`inline-block whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium ${PRECISION_LEVEL_CLASS_NAMES[level]}`}
    >
      {translate(ScenarioMessageKey.PRECISION_BADGE, {
        level: translate(PRECISION_LEVEL_MESSAGE_KEYS[level]),
        value: Math.round(precision),
      })}
    </span>
  )
}
