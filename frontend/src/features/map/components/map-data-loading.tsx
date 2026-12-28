import { useTranslations } from 'next-intl'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'

export function MapDataLoading() {
  const translate = useTranslations(TranslationNamespace.MAP)

  return (
    <p
      role="status"
      className="pointer-events-none absolute left-1/2 top-4 z-[1000] -translate-x-1/2 rounded bg-white px-4 py-2 text-sm text-gray-900 shadow"
    >
      {translate(MapMessageKey.LOADING)}
    </p>
  )
}
