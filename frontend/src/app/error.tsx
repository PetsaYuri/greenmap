'use client'

import { useTranslations } from 'next-intl'
import { ErrorsMessageKey } from '@/utils/i18n/enums/errors-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { ApiConnectionError } from '@/utils/errors/api-connection.error'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  const translate = useTranslations(TranslationNamespace.ERRORS)
  const message =
    error instanceof ApiConnectionError
      ? translate(ErrorsMessageKey.CONNECTION)
      : translate(ErrorsMessageKey.GENERAL)

  return (
    <main className="flex h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <p className="max-w-md text-lg">{message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded bg-green-800 px-4 py-2 text-white hover:bg-green-700"
      >
        {translate(ErrorsMessageKey.RETRY)}
      </button>
    </main>
  )
}
