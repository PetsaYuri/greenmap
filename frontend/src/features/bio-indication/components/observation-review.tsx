'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import { UserRole } from '@/shared/enums/user-role'
import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'
import type { ReviewObservation } from '@/shared/interfaces/review-observation.interface'
import type { TreeSpecies } from '@/shared/interfaces/tree-species.interface'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { getNewObservations } from '../api/get-new-observations'
import { getTreeSpecies } from '../api/get-tree-species'
import { ObservationReviewCard } from './observation-review-card'

export function ObservationReview() {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const router = useRouter()
  const { user, isLoading } = useCurrentUser()
  const isAdmin = user?.role === UserRole.ADMIN
  const [treeSpecies, setTreeSpecies] = useState<TreeSpecies[]>([])
  const [response, setResponse] = useState<AppResponseBody<
    ReviewObservation[]
  > | null>(null)
  const [reviewedCount, setReviewedCount] = useState(0)
  const [loadError, setLoadError] = useState<unknown>(null)

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      router.replace(PAGE_PATHS.MAP)
    }
  }, [isLoading, isAdmin, router])

  useEffect(() => {
    if (isAdmin) {
      getTreeSpecies().then(setTreeSpecies).catch(setLoadError)
    }
  }, [isAdmin])

  useEffect(() => {
    if (isAdmin) {
      getNewObservations().then(setResponse).catch(setLoadError)
    }
  }, [isAdmin, reviewedCount])

  if (loadError) {
    throw loadError
  }

  if (!isAdmin || !response) {
    return null
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-4 text-sm text-gray-900">
      <h1 className="text-lg font-semibold">
        {translate(BioIndicationMessageKey.REVIEW_TITLE)}
      </h1>
      <p>
        {translate(BioIndicationMessageKey.WAITING, {
          count: response.pagination!.total,
        })}
      </p>
      {response.data.map((observation) => (
        <ObservationReviewCard
          key={observation.id}
          observation={observation}
          treeSpecies={treeSpecies}
          onReviewed={() => setReviewedCount((current) => current + 1)}
        />
      ))}
    </div>
  )
}
