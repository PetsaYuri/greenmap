'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { saveScenario } from '../api/save-scenario'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'
import type { ScenarioSaveProps } from './interfaces/scenario-save-props.interface'

const NAME_MAX_LENGTH = Number(process.env.NEXT_PUBLIC_SCENARIO_NAME_MAX_LENGTH)

export function ScenarioSaveForm({
  plantings,
  canSave,
  onSaved,
}: ScenarioSaveProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const [name, setName] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [savedPlantings, setSavedPlantings] = useState<
    ScenarioPlantingDraft[] | null
  >(null)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)
    setError(null)

    try {
      onSaved(await saveScenario(name, plantings), plantings)
      setSavedPlantings(plantings)
      setName('')
    } catch (saveError) {
      setError(saveError)
    }

    setIsSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1 text-sm">
      <div className="flex gap-2">
        <input
          type="text"
          value={name}
          maxLength={NAME_MAX_LENGTH}
          onChange={(event) => setName(event.target.value)}
          aria-label={translate(ScenarioMessageKey.SAVE_NAME_LABEL)}
          placeholder={translate(ScenarioMessageKey.SAVE_NAME_LABEL)}
          className="min-w-0 flex-1 rounded border border-gray-300 px-2 py-1"
        />
        <button
          type="submit"
          disabled={!canSave || isSaving || !name.trim()}
          className="rounded bg-green-700 px-3 py-1 font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
        >
          {translate(ScenarioMessageKey.SAVE)}
        </button>
      </div>

      {savedPlantings === plantings && (
        <p role="status" className="text-green-800">
          {translate(ScenarioMessageKey.SAVED)}{' '}
          <Link href={PAGE_PATHS.SCENARIOS} className="underline">
            {translate(ScenarioMessageKey.MY_SCENARIOS)}
          </Link>
        </p>
      )}

      {error !== null && (
        <p role="alert" className="text-red-700">
          {errorDetails
            ? translate(ScenarioMessageKey.SAVE_REJECTED, {
                details: errorDetails,
              })
            : translate(ScenarioMessageKey.SAVE_FAILED)}
        </p>
      )}
    </form>
  )
}
