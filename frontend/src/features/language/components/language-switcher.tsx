'use client'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import {
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
  type FocusEvent,
  type KeyboardEvent,
} from 'react'
import { setLocale } from '@/features/language/actions/set-locale'
import { getLanguageName } from '@/features/language/utils/get-language-name'
import { LanguageMessageKey } from '@/utils/i18n/enums/language-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { LanguageFlag } from './language-flag'
import type { LanguageSwitcherProps } from './interfaces/language-switcher-props.interface'

export function LanguageSwitcher({ locales }: LanguageSwitcherProps) {
  const router = useRouter()
  const currentLocale = useLocale()
  const translate = useTranslations(TranslationNamespace.LANGUAGE)
  const [isPending, startTransition] = useTransition()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  function select(locale: string) {
    setIsOpen(false)

    if (locale === currentLocale) {
      return
    }

    startTransition(async () => {
      await setLocale(locale)
      router.refresh()
    })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      setIsOpen(false)
      buttonRef.current?.focus()
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (
      event.relatedTarget &&
      !containerRef.current?.contains(event.relatedTarget)
    ) {
      setIsOpen(false)
    }
  }

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className="relative"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={translate(LanguageMessageKey.LABEL)}
        aria-expanded={isOpen}
        aria-controls={listId}
        disabled={isPending}
        onClick={() => setIsOpen((value) => !value)}
        className="flex items-center gap-2 rounded border border-gray-300 bg-white px-2 py-1 text-sm text-gray-900 shadow disabled:text-gray-500"
      >
        <LanguageFlag locale={currentLocale} />
        <span>{getLanguageName(currentLocale)}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {isOpen && (
        <ul
          id={listId}
          className="absolute right-0 mt-1 min-w-full rounded border border-gray-300 bg-white py-1 text-sm text-gray-900 shadow"
        >
          {locales.map((locale) => (
            <li key={locale}>
              <button
                type="button"
                aria-current={locale === currentLocale}
                onClick={() => select(locale)}
                className={`flex w-full items-center gap-2 whitespace-nowrap px-2 py-1 hover:bg-gray-100 focus-visible:bg-gray-100 ${
                  locale === currentLocale ? 'font-semibold' : ''
                }`}
              >
                <LanguageFlag locale={locale} />
                <span>{getLanguageName(locale)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
