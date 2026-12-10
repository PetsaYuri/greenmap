'use client'

import { useLocale, useTranslations } from 'next-intl'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ScenarioListEntryProps } from './interfaces/scenario-list-entry-props.interface'

export function ScenarioListEntry({
  scenario,
  onOpen,
}: ScenarioListEntryProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const locale = useLocale()

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group min-w-0 flex-1 text-left"
    >
      <span className="block break-words font-medium group-hover:underline">
        {scenario.name}
      </span>
      <span className="block text-sm text-gray-600">
        {new Date(scenario.created_at).toLocaleString(locale, {
          dateStyle: 'medium',
          timeStyle: 'short',
        })}
        {' · '}
        {translate(ScenarioMessageKey.BASELINE_VERSION, {
          version: scenario.baseline_version_id,
        })}
      </span>
    </button>
  )
}
