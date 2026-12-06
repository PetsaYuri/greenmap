'use client'

import { useTranslations } from 'next-intl'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'

export function MapLoading() {
  const translate = useTranslations(TranslationNamespace.MAP)

  return <p className="p-4">{translate(MapMessageKey.LOADING)}</p>
}
