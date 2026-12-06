import { cookies, headers } from 'next/headers'
import { LOCALE_COOKIE_NAME } from './locale-cookie-name'

export async function resolveLocale(): Promise<string> {
  const supportedLocales = process.env.SUPPORTED_LOCALES!.split(',')
  const defaultLocale = process.env.DEFAULT_LOCALE!

  const cookieStore = await cookies()
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value

  if (cookieLocale && supportedLocales.includes(cookieLocale)) {
    return cookieLocale
  }

  const headerStore = await headers()
  const browserLocale = (headerStore.get('accept-language') ?? '')
    .split(',')
    .map((language) => language.split(';')[0].trim().slice(0, 2).toLowerCase())
    .find((language) => supportedLocales.includes(language))

  return browserLocale ?? defaultLocale
}
