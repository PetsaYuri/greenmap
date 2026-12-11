'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'

export function SurveyLink() {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const { user } = useCurrentUser()

  if (!user) {
    return null
  }

  return (
    <Link href={PAGE_PATHS.SURVEY} className="hover:underline">
      {translate(BioIndicationMessageKey.TITLE)}
    </Link>
  )
}
