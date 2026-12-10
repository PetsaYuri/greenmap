'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { AuthMessageKey } from '@/utils/i18n/enums/auth-message-key.enum'
import { ErrorsMessageKey } from '@/utils/i18n/enums/errors-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { AUTH_FORM_CONFIG } from '../config/auth-form.config'
import { AUTH_ERROR_MESSAGE_KEYS } from '../constants/auth-error-message-keys'
import type { AuthFormProps } from './interfaces/auth-form-props.interface'

export function AuthForm({ mode }: AuthFormProps) {
  const translate = useTranslations(TranslationNamespace.AUTH)
  const translateError = useTranslations(TranslationNamespace.ERRORS)
  const router = useRouter()
  const [error, setError] = useState<unknown>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    titleKey,
    submitKey,
    linkKey,
    linkPath,
    passwordAutoComplete,
    submit,
  } = AUTH_FORM_CONFIG[mode]

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    setError(null)
    setIsSubmitting(true)

    try {
      await submit({
        email: String(formData.get('email')),
        password: String(formData.get('password')),
      })

      router.push(PAGE_PATHS.MAP)
    } catch (submitError) {
      setError(submitError)
      setIsSubmitting(false)
    }
  }

  const getErrorMessage = () => {
    const messageKey =
      error instanceof ApiResponseError
        ? AUTH_ERROR_MESSAGE_KEYS[error.status]
        : undefined

    return messageKey
      ? translate(messageKey)
      : translateError(ErrorsMessageKey.CONNECTION)
  }

  return (
    <section className="flex w-full max-w-sm flex-col gap-4 rounded bg-white p-6 text-gray-900 shadow">
      <h1 className="text-xl font-semibold">{translate(titleKey)}</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-gray-600">
            {translate(AuthMessageKey.EMAIL_LABEL)}
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="rounded border border-gray-300 px-2 py-1"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-gray-600">
            {translate(AuthMessageKey.PASSWORD_LABEL)}
          </span>
          <input
            type="password"
            name="password"
            autoComplete={passwordAutoComplete}
            required
            className="rounded border border-gray-300 px-2 py-1"
          />
        </label>

        {error !== null && (
          <p role="alert" className="text-sm text-red-700">
            {getErrorMessage()}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-green-700 px-3 py-2 font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
        >
          {translate(submitKey)}
        </button>
      </form>

      <div className="flex justify-between gap-3 text-sm">
        <Link href={linkPath} className="underline">
          {translate(linkKey)}
        </Link>
        <Link href={PAGE_PATHS.MAP} className="underline">
          {translate(AuthMessageKey.TO_MAP)}
        </Link>
      </div>
    </section>
  )
}
