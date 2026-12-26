'use server'

import { cookies } from 'next/headers'
import { LOCALE_COOKIE_NAME } from '@/utils/i18n/locale-cookie-name'

export async function setLocale(locale: string): Promise<void> {
  const supportedLocales = process.env.SUPPORTED_LOCALES!.split(',')

  if (!supportedLocales.includes(locale)) {
    throw new Error(`Unsupported locale: ${locale}`)
  }

  const cookieStore = await cookies()

  cookieStore.set(LOCALE_COOKIE_NAME, locale, {
    path: '/',
    maxAge: Number(process.env.LOCALE_COOKIE_MAX_AGE_SECONDS),
    sameSite: 'lax',
  })
}
