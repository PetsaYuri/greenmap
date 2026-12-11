'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import { UserRole } from '@/shared/enums/user-role'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'

export function ReviewLink() {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const { user } = useCurrentUser()

  if (user?.role !== UserRole.ADMIN) {
    return null
  }

  return (
    <Link href={PAGE_PATHS.REVIEW} className="hover:underline">
      {translate(BioIndicationMessageKey.REVIEW_TITLE)}
    </Link>
  )
}
