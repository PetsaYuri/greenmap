'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import type { TreeSpecies } from '@/shared/interfaces/tree-species.interface'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { getTreeSpecies } from '../api/get-tree-species'
import { ObservationForm } from './observation-form'

export function ObservationSurvey() {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const router = useRouter()
  const { user, isLoading } = useCurrentUser()
  const [treeSpecies, setTreeSpecies] = useState<TreeSpecies[]>([])
  const [savedCount, setSavedCount] = useState(0)
  const [loadError, setLoadError] = useState<unknown>(null)
  const userId = user?.id

  useEffect(() => {
    if (!isLoading && !userId) {
      router.replace(PAGE_PATHS.LOGIN)
    }
  }, [isLoading, userId, router])

  useEffect(() => {
    getTreeSpecies().then(setTreeSpecies).catch(setLoadError)
  }, [])

  if (loadError) {
    throw loadError
  }

  if (!userId) {
    return null
  }

  const handleSaved = () => {
    setSavedCount((current) => current + 1)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-4 rounded bg-white p-4 text-sm text-gray-900 shadow">
      <h1 className="text-lg font-semibold">
        {translate(BioIndicationMessageKey.TITLE)}
      </h1>
      {savedCount > 0 && (
        <p role="status" className="text-green-800">
          {translate(BioIndicationMessageKey.SAVED)}
        </p>
      )}
      <ObservationForm
        key={savedCount}
        treeSpecies={treeSpecies}
        onSaved={handleSaved}
      />
    </div>
  )
}
