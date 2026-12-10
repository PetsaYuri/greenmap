'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { MouseEvent } from 'react'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { AuthMessageKey } from '@/utils/i18n/enums/auth-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'

export function ScenarioGuestMessage() {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const translateAuth = useTranslations(TranslationNamespace.AUTH)

  const confirmLeaving = (event: MouseEvent) => {
    if (!window.confirm(translate(ScenarioMessageKey.LEAVE_CONFIRMATION))) {
      event.preventDefault()
    }
  }

  return (
    <div className="flex flex-col gap-1 rounded bg-green-50 px-2 py-1 text-sm">
      <p>{translate(ScenarioMessageKey.GUEST_MESSAGE)}</p>
      <div className="flex gap-3">
        <Link
          href={PAGE_PATHS.LOGIN}
          onClick={confirmLeaving}
          className="underline"
        >
          {translateAuth(AuthMessageKey.LOG_IN)}
        </Link>
        <Link
          href={PAGE_PATHS.REGISTRATION}
          onClick={confirmLeaving}
          className="underline"
        >
          {translateAuth(AuthMessageKey.REGISTER)}
        </Link>
      </div>
    </div>
  )
}
