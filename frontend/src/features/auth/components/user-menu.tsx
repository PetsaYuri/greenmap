'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { AuthMessageKey } from '@/utils/i18n/enums/auth-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { useCurrentUser } from '../hooks/use-current-user'

export function UserMenu() {
  const translate = useTranslations(TranslationNamespace.AUTH)
  const { user, isLoading, logOutCurrentUser } = useCurrentUser()

  if (isLoading) {
    return null
  }

  if (!user) {
    return (
      <Link
        href={PAGE_PATHS.LOGIN}
        className="rounded border border-gray-300 bg-white px-2 py-1 text-sm text-gray-900 shadow"
      >
        {translate(AuthMessageKey.LOG_IN)}
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-3 rounded border border-gray-300 bg-white px-2 py-1 text-sm text-gray-900 shadow">
      <span>{user.email}</span>
      <button type="button" onClick={logOutCurrentUser} className="underline">
        {translate(AuthMessageKey.LOG_OUT)}
      </button>
    </div>
  )
}
