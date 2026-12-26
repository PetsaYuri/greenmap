'use client'

import { useTranslations } from 'next-intl'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ScenarioPaginationProps } from './interfaces/scenario-pagination-props.interface'

export function ScenarioPagination({
  page,
  pagination,
  onPageChange,
}: ScenarioPaginationProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const pageCount = pagination
    ? Math.ceil(pagination.total / pagination.size)
    : 0

  if (pageCount <= 1) {
    return null
  }

  return (
    <div className="flex items-center justify-center gap-4 text-sm">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 0}
        className="underline disabled:text-gray-400 disabled:no-underline"
      >
        {translate(ScenarioMessageKey.PREVIOUS_PAGE)}
      </button>
      <span>
        {translate(ScenarioMessageKey.PAGE_NUMBER, {
          page: page + 1,
          total: pageCount,
        })}
      </span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page + 1 >= pageCount}
        className="underline disabled:text-gray-400 disabled:no-underline"
      >
        {translate(ScenarioMessageKey.NEXT_PAGE)}
      </button>
    </div>
  )
}
