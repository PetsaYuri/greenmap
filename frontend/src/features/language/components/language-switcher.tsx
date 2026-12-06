'use client'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useTransition } from 'react'
import { setLocale } from '@/features/language/actions/set-locale'
import { getLanguageName } from '@/features/language/utils/get-language-name'
import { LanguageMessageKey } from '@/utils/i18n/enums/language-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { LanguageSwitcherProps } from './interfaces/language-switcher-props.interface'

export function LanguageSwitcher({ locales }: LanguageSwitcherProps) {
  const router = useRouter()
  const currentLocale = useLocale()
  const translate = useTranslations(TranslationNamespace.LANGUAGE)
  const [isPending, startTransition] = useTransition()

  function handleChange(locale: string) {
    startTransition(async () => {
      await setLocale(locale)
      router.refresh()
    })
  }

  return (
    <select
      aria-label={translate(LanguageMessageKey.LABEL)}
      value={currentLocale}
      disabled={isPending}
      onChange={(event) => handleChange(event.target.value)}
      className="rounded border border-gray-300 bg-white px-2 py-1 text-sm text-gray-900 shadow disabled:text-gray-500"
    >
      {locales.map((locale) => (
        <option key={locale} value={locale}>
          {getLanguageName(locale)}
        </option>
      ))}
    </select>
  )
}
