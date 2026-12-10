'use client'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import type { ScenarioListItem } from '@/shared/interfaces/scenario-list-item.interface'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { deleteScenario } from '../api/delete-scenario'
import { getScenarios } from '../api/get-scenarios'
import { openScenario } from '../utils/open-scenario'
import {
  hasUnsavedPlantings,
  readOpenedScenario,
  storeOpenedScenario,
} from '../utils/scenario-storage'

export function ScenarioList() {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const locale = useLocale()
  const router = useRouter()
  const { user, isLoading } = useCurrentUser()
  const [page, setPage] = useState(0)
  const [reloadCount, setReloadCount] = useState(0)
  const [response, setResponse] = useState<AppResponseBody<
    ScenarioListItem[]
  > | null>(null)
  const [errorKey, setErrorKey] = useState<ScenarioMessageKey | null>(null)
  const userId = user?.id

  useEffect(() => {
    if (!isLoading && !userId) {
      router.replace(PAGE_PATHS.LOGIN)
    }
  }, [isLoading, userId, router])

  useEffect(() => {
    if (!userId) {
      return
    }

    let isCancelled = false

    getScenarios(page)
      .then((loadedResponse) => {
        if (!isCancelled) {
          setResponse(loadedResponse)
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setErrorKey(ScenarioMessageKey.LIST_FAILED)
        }
      })

    return () => {
      isCancelled = true
    }
  }, [userId, page, reloadCount])

  async function handleOpen(id: number) {
    if (
      hasUnsavedPlantings() &&
      !window.confirm(translate(ScenarioMessageKey.OPEN_CONFIRMATION))
    ) {
      return
    }

    setErrorKey(null)

    try {
      await openScenario(id, userId!)
    } catch {
      setErrorKey(ScenarioMessageKey.OPEN_FAILED)

      return
    }

    router.push(PAGE_PATHS.MAP)
  }

  async function handleDelete({ id, name }: ScenarioListItem) {
    if (
      !window.confirm(
        translate(ScenarioMessageKey.DELETE_CONFIRMATION, { name }),
      )
    ) {
      return
    }

    setErrorKey(null)

    try {
      await deleteScenario(id)
    } catch {
      setErrorKey(ScenarioMessageKey.DELETE_FAILED)

      return
    }

    if (readOpenedScenario()?.id === id) {
      storeOpenedScenario(null)
    }

    if (response?.data.length === 1 && page > 0) {
      setPage(page - 1)
    } else {
      setReloadCount((count) => count + 1)
    }
  }

  if (!userId) {
    return null
  }

  const pagination = response?.pagination
  const pageCount = pagination
    ? Math.ceil(pagination.total / pagination.size)
    : 0

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-3 text-gray-900">
      <h1 className="text-xl font-semibold">
        {translate(ScenarioMessageKey.MY_SCENARIOS)}
      </h1>

      {errorKey && (
        <p role="alert" className="text-red-700">
          {translate(errorKey)}
        </p>
      )}

      {response?.data.length === 0 && (
        <p className="text-gray-600">
          {translate(ScenarioMessageKey.LIST_EMPTY)}
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {response?.data.map((scenario) => (
          <li
            key={scenario.id}
            className="flex items-center justify-between gap-4 rounded bg-white p-3 shadow"
          >
            <button
              type="button"
              onClick={() => handleOpen(scenario.id)}
              className="group min-w-0 flex-1 text-left"
            >
              <span className="block break-words font-medium group-hover:underline">
                {scenario.name}
              </span>
              <span className="block text-sm text-gray-600">
                {new Date(scenario.created_at).toLocaleString(locale, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
                {' · '}
                {translate(ScenarioMessageKey.BASELINE_VERSION, {
                  version: scenario.baseline_version_id,
                })}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleDelete(scenario)}
              className="text-sm text-red-700 underline"
            >
              {translate(ScenarioMessageKey.DELETE)}
            </button>
          </li>
        ))}
      </ul>

      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-4 text-sm">
          <button
            type="button"
            onClick={() => setPage(page - 1)}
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
            onClick={() => setPage(page + 1)}
            disabled={page + 1 >= pageCount}
            className="underline disabled:text-gray-400 disabled:no-underline"
          >
            {translate(ScenarioMessageKey.NEXT_PAGE)}
          </button>
        </div>
      )}
    </section>
  )
}
