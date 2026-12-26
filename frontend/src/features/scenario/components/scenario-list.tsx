'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import type { ScenarioListItem } from '@/shared/interfaces/scenario-list-item.interface'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { deleteScenario } from '../api/delete-scenario'
import { getScenario } from '../api/get-scenario'
import { getScenarios } from '../api/get-scenarios'
import { updateScenario } from '../api/update-scenario'
import { openScenario } from '../utils/open-scenario'
import {
  hasUnsavedPlantings,
  readOpenedScenario,
  storeOpenedScenario,
} from '../utils/scenario-storage'
import { toRecommendationPath } from '../utils/to-recommendation-path'
import { ScenarioListEntry } from './scenario-list-entry'
import { ScenarioPagination } from './scenario-pagination'

export function ScenarioList() {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const router = useRouter()
  const { user, isLoading } = useCurrentUser()
  const [page, setPage] = useState(0)
  const [reloadCount, setReloadCount] = useState(0)
  const [response, setResponse] = useState<AppResponseBody<
    ScenarioListItem[]
  > | null>(null)
  const [errorKey, setErrorKey] = useState<ScenarioMessageKey | null>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)
  const [comparedIds, setComparedIds] = useState<number[]>([])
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
      openScenario(await getScenario(id), userId!)
    } catch {
      setErrorKey(ScenarioMessageKey.OPEN_FAILED)

      return
    }

    router.push(PAGE_PATHS.MAP)
  }

  async function handlePublicationChange({
    id,
    is_published,
  }: ScenarioListItem) {
    setErrorKey(null)
    setCopiedId(null)

    try {
      await updateScenario(id, { is_published: !is_published })
    } catch {
      setErrorKey(ScenarioMessageKey.PUBLICATION_FAILED)

      return
    }

    setReloadCount((count) => count + 1)
  }

  async function handleLinkCopy({ id, public_code }: ScenarioListItem) {
    setErrorKey(null)

    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${toRecommendationPath(public_code)}`,
      )
    } catch {
      setErrorKey(ScenarioMessageKey.COPY_FAILED)

      return
    }

    setCopiedId(id)
  }

  function toggleCompared(id: number) {
    setComparedIds((current) =>
      current.includes(id)
        ? current.filter((comparedId) => comparedId !== id)
        : [...current, id],
    )
  }

  function handleCompare() {
    const [first, second] = comparedIds

    router.push(`${PAGE_PATHS.COMPARISON}?first=${first}&second=${second}`)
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

    setComparedIds((current) =>
      current.filter((comparedId) => comparedId !== id),
    )

    if (response?.data.length === 1 && page > 0) {
      setPage(page - 1)
    } else {
      setReloadCount((count) => count + 1)
    }
  }

  if (!userId) {
    return null
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-3 text-gray-900">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">
          {translate(ScenarioMessageKey.MY_SCENARIOS)}
        </h1>
        <button
          type="button"
          onClick={handleCompare}
          disabled={comparedIds.length !== 2}
          className="rounded bg-green-700 px-3 py-1 text-sm font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
        >
          {translate(ScenarioMessageKey.COMPARE, { count: comparedIds.length })}
        </button>
      </div>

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
            <input
              type="checkbox"
              checked={comparedIds.includes(scenario.id)}
              disabled={
                comparedIds.length === 2 && !comparedIds.includes(scenario.id)
              }
              onChange={() => toggleCompared(scenario.id)}
              aria-label={translate(ScenarioMessageKey.COMPARE_SELECT, {
                name: scenario.name,
              })}
              className="h-4 w-4"
            />
            <ScenarioListEntry
              scenario={scenario}
              onOpen={() => handleOpen(scenario.id)}
            />
            {scenario.is_published && (
              <button
                type="button"
                onClick={() => handleLinkCopy(scenario)}
                className="text-sm underline"
              >
                {translate(
                  copiedId === scenario.id
                    ? ScenarioMessageKey.LINK_COPIED
                    : ScenarioMessageKey.COPY_LINK,
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => handlePublicationChange(scenario)}
              className="text-sm text-green-800 underline"
            >
              {translate(
                scenario.is_published
                  ? ScenarioMessageKey.UNPUBLISH
                  : ScenarioMessageKey.PUBLISH,
              )}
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

      <ScenarioPagination
        page={page}
        pagination={response?.pagination}
        onPageChange={setPage}
      />
    </section>
  )
}
