import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { AppHeader } from '@/features/header/components/app-header'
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
      <body className="flex h-full flex-col">
        <NextIntlClientProvider>
          <AppHeader />
          <div className="min-h-0 flex-1 overflow-auto">{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
