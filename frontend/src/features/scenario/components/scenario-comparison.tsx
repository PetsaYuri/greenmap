'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import { IndicatorSwitcher } from '@/features/cell/components/indicator-switcher'
import { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { getScenario } from '../api/get-scenario'
import { toComparedCells } from '../utils/to-compared-cells'
import { ComparisonCellTable } from './comparison-cell-table'
import type { ScenarioComparisonProps } from './interfaces/scenario-comparison-props.interface'
import { ScenarioSummary } from './scenario-summary'

const ComparisonMap = dynamic(
  () => import('./comparison-map').then((module) => module.ComparisonMap),
  { ssr: false },
)

export function ScenarioComparison({
  firstId,
  secondId,
}: ScenarioComparisonProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const router = useRouter()
  const { user, isLoading } = useCurrentUser()
  const [scenarios, setScenarios] = useState<[Scenario, Scenario] | null>(null)
  const [hasFailed, setHasFailed] = useState(false)
  const [indicator, setIndicator] = useState(CellIndicator.GREENING_SHARE)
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

    Promise.all([getScenario(firstId), getScenario(secondId)])
      .then((loadedScenarios) => {
        if (!isCancelled) {
          setScenarios(loadedScenarios)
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
  }, [userId, firstId, secondId])

  if (!userId) {
    return null
  }

  const renderComparison = ([first, second]: [Scenario, Scenario]) => {
    if (first.baseline_version_id !== second.baseline_version_id) {
      return (
        <p role="alert" className="rounded bg-amber-50 p-3">
          {translate(ScenarioMessageKey.COMPARISON_VERSIONS_DIFFER, {
            first: first.baseline_version_id,
            second: second.baseline_version_id,
          })}
        </p>
      )
    }

    return (
      <>
        <div className="grid gap-3 lg:grid-cols-2">
          {[first, second].map((scenario) => (
            <article
              key={scenario.id}
              className="overflow-x-auto rounded bg-white p-3 text-sm shadow"
            >
              <h2 className="mb-2 break-words text-base font-semibold">
                {scenario.name}
              </h2>
              <ScenarioSummary summary={scenario.forecast.summary} />
            </article>
          ))}
        </div>

        <ComparisonMap first={first} second={second} />

        <div className="flex flex-col gap-3 rounded bg-white p-3 text-sm shadow">
          <div className="max-w-xs">
            <IndicatorSwitcher
              indicator={indicator}
              onIndicatorChange={setIndicator}
            />
          </div>
          <ComparisonCellTable
            cells={toComparedCells(
              first.forecast.cells,
              second.forecast.cells,
              indicator,
            )}
            firstName={first.name}
            secondName={second.name}
          />
        </div>
      </>
    )
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-3 text-gray-900">
      <h1 className="text-xl font-semibold">
        {translate(ScenarioMessageKey.COMPARISON_TITLE)}
      </h1>
      <Link href={PAGE_PATHS.SCENARIOS} className="underline">
        {translate(ScenarioMessageKey.MY_SCENARIOS)}
      </Link>

      {hasFailed && (
        <p role="alert" className="text-red-700">
          {translate(ScenarioMessageKey.COMPARISON_FAILED)}
        </p>
      )}

      {scenarios && renderComparison(scenarios)}
    </section>
  )
}
