'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useId } from 'react'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { useDropdown } from '@/utils/hooks/use-dropdown'
import { AuthMessageKey } from '@/utils/i18n/enums/auth-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { useCurrentUser } from '../hooks/use-current-user'

export function UserMenu() {
  const translate = useTranslations(TranslationNamespace.AUTH)
  const translateScenario = useTranslations(TranslationNamespace.SCENARIO)
  const { user, isLoading, logOutCurrentUser } = useCurrentUser()
  const {
    isOpen,
    setIsOpen,
    containerRef,
    buttonRef,
    handleKeyDown,
    handleBlur,
  } = useDropdown()
  const listId = useId()

  if (isLoading) {
    return null
  }

  if (!user) {
    return (
      <Link
        href={PAGE_PATHS.LOGIN}
        className="rounded border border-gray-300 px-2 py-1 text-sm hover:bg-gray-100"
      >
        {translate(AuthMessageKey.LOG_IN)}
      </Link>
    )
  }

  const logOut = async () => {
    setIsOpen(false)
    await logOutCurrentUser()
  }

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className="relative text-sm"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((value) => !value)}
        className="flex items-center gap-2 rounded border border-gray-300 bg-white px-2 py-1 shadow"
      >
        <span>{user.email}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {isOpen && (
        <ul
          id={listId}
          className="absolute right-0 mt-1 min-w-full rounded border border-gray-300 bg-white py-1 shadow"
        >
          <li>
            <Link
              href={PAGE_PATHS.SCENARIOS}
              onClick={() => setIsOpen(false)}
              className="block whitespace-nowrap px-2 py-1 hover:bg-gray-100 focus-visible:bg-gray-100"
            >
              {translateScenario(ScenarioMessageKey.MY_SCENARIOS)}
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={logOut}
              className="block w-full whitespace-nowrap px-2 py-1 text-left hover:bg-gray-100 focus-visible:bg-gray-100"
            >
              {translate(AuthMessageKey.LOG_OUT)}
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}
