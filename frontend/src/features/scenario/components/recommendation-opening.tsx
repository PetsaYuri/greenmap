'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { getPublishedScenario } from '../api/get-published-scenario'
import { openScenario } from '../utils/open-scenario'
import { hasUnsavedPlantings } from '../utils/scenario-storage'
import type { RecommendationOpeningProps } from './interfaces/recommendation-opening-props.interface'

export function RecommendationOpening({
  publicCode,
}: RecommendationOpeningProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const router = useRouter()
  const [isUnavailable, setIsUnavailable] = useState(false)

  useEffect(() => {
    let isCancelled = false

    getPublishedScenario(publicCode)
      .then((scenario) => {
        if (isCancelled) {
          return
        }

        if (
          hasUnsavedPlantings() &&
          !window.confirm(translate(ScenarioMessageKey.OPEN_CONFIRMATION))
        ) {
          router.replace(PAGE_PATHS.RECOMMENDATIONS)

          return
        }

        openScenario(scenario, null)
        router.replace(PAGE_PATHS.MAP)
      })
      .catch(() => {
        if (!isCancelled) {
          setIsUnavailable(true)
        }
      })

    return () => {
      isCancelled = true
    }
  }, [publicCode, router, translate])

  if (!isUnavailable) {
    return null
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-3 text-gray-900">
      <p role="alert">{translate(ScenarioMessageKey.NOT_AVAILABLE)}</p>
      <Link href={PAGE_PATHS.RECOMMENDATIONS} className="underline">
        {translate(ScenarioMessageKey.RECOMMENDATIONS)}
      </Link>
    </section>
  )
}
