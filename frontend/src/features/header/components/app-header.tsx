import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { UserMenu } from '@/features/auth/components/user-menu'
import { LanguageSwitcher } from '@/features/language/components/language-switcher'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { AppMessageKey } from '@/utils/i18n/enums/app-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { ReviewLink } from './review-link'
import { SurveyLink } from './survey-link'

export function AppHeader() {
  const translate = useTranslations(TranslationNamespace.APP)
  const translateScenario = useTranslations(TranslationNamespace.SCENARIO)
  const locales = process.env.SUPPORTED_LOCALES!.split(',')

  return (
    <header className="sticky top-0 z-[1100] flex h-14 shrink-0 items-center justify-between gap-4 border-b border-gray-300 bg-white px-4 text-gray-900">
      <div className="flex items-center gap-6">
        <Link
          href={PAGE_PATHS.MAP}
          className="text-lg font-semibold text-green-800"
        >
          {translate(AppMessageKey.TITLE)}
        </Link>
        <Link href={PAGE_PATHS.RECOMMENDATIONS} className="hover:underline">
          {translateScenario(ScenarioMessageKey.RECOMMENDATIONS)}
        </Link>
        <SurveyLink />
        <ReviewLink />
      </div>

      <div className="flex items-center gap-3">
        <UserMenu />
        <LanguageSwitcher locales={locales} />
      </div>
    </header>
  )
}
