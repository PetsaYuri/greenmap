import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { AppMessageKey } from '@/utils/i18n/enums/app-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const translate = await getTranslations(TranslationNamespace.APP)

  return {
    title: translate(AppMessageKey.TITLE),
    description: translate(AppMessageKey.DESCRIPTION),
  }
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const locale = await getLocale()

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
