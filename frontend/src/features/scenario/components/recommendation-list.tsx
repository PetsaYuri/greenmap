'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import type { ScenarioListItem } from '@/shared/interfaces/scenario-list-item.interface'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { getPublishedScenarios } from '../api/get-published-scenarios'
import { toRecommendationPath } from '../utils/to-recommendation-path'
import { ScenarioListEntry } from './scenario-list-entry'
import { ScenarioPagination } from './scenario-pagination'

export function RecommendationList() {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const router = useRouter()
  const [page, setPage] = useState(0)
  const [response, setResponse] = useState<AppResponseBody<
    ScenarioListItem[]
  > | null>(null)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    let isCancelled = false

    getPublishedScenarios(page)
      .then((loadedResponse) => {
        if (!isCancelled) {
          setResponse(loadedResponse)
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setHasFailed(true)
        }
      })

    return () => {
      isCancelled = true
    }
  }, [page])

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-3 text-gray-900">
      <h1 className="text-xl font-semibold">
        {translate(ScenarioMessageKey.RECOMMENDATIONS)}
      </h1>

      {hasFailed && (
        <p role="alert" className="text-red-700">
          {translate(ScenarioMessageKey.LIST_FAILED)}
        </p>
      )}

      {response?.data.length === 0 && (
        <p className="text-gray-600">
          {translate(ScenarioMessageKey.RECOMMENDATIONS_EMPTY)}
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {response?.data.map((scenario) => (
          <li key={scenario.id} className="flex rounded bg-white p-3 shadow">
            <ScenarioListEntry
              scenario={scenario}
              onOpen={() =>
                router.push(toRecommendationPath(scenario.public_code))
              }
            />
          </li>
        ))}
      </ul>

      <ScenarioPagination
        page={page}
        pagination={response?.pagination}
        onPageChange={setPage}
      />
    </section>
  )
}
