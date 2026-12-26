'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { PAGE_PATHS } from '@/utils/constants/page-paths'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { saveScenario } from '../api/save-scenario'
import { updateScenario } from '../api/update-scenario'
import { COPY_NAME_SUFFIX_PATTERN } from '../constants/copy-name-suffix-pattern'
import type { OpenedScenario } from '../interfaces/opened-scenario.interface'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'
import { areSamePlantings } from '../utils/are-same-plantings'
import { toScenarioPlantings } from '../utils/to-scenario-plantings'
import type { ScenarioSaveProps } from './interfaces/scenario-save-props.interface'

const NAME_MAX_LENGTH = Number(process.env.NEXT_PUBLIC_SCENARIO_NAME_MAX_LENGTH)

export function ScenarioSaveForm({
  plantings,
  canSave,
  openedScenario,
  currentBaselineId,
  onSaved,
}: ScenarioSaveProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const [typedName, setTypedName] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [savedPlantings, setSavedPlantings] = useState<
    ScenarioPlantingDraft[] | null
  >(null)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null
  const name = typedName ?? openedScenario?.name ?? ''
  const isSubmitDisabled = !canSave || isSaving || !name.trim()
  const isOutdated =
    openedScenario !== null &&
    currentBaselineId !== null &&
    openedScenario.baselineVersionId !== currentBaselineId

  async function submit(request: () => Promise<Scenario>) {
    setIsSaving(true)
    setError(null)

    try {
      onSaved(await request(), plantings)
      setSavedPlantings(plantings)
      setTypedName(null)
    } catch (saveError) {
      setError(saveError)
    }

    setIsSaving(false)
  }

  const saveChanges = ({ id, savedPlantings }: OpenedScenario) => {
    const hasNewPlantings = !areSamePlantings(plantings, savedPlantings)

    return updateScenario(id, {
      name,
      plantings: hasNewPlantings ? toScenarioPlantings(plantings) : undefined,
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void submit(() =>
      openedScenario
        ? saveChanges(openedScenario)
        : saveScenario(name, plantings),
    )
  }

  const recalculate = ({ id }: OpenedScenario) =>
    submit(() =>
      updateScenario(id, { name, plantings: toScenarioPlantings(plantings) }),
    )

  const toCopyName = (originalName: string) => {
    const suffix = originalName.match(COPY_NAME_SUFFIX_PATTERN)
    const key = suffix
      ? ScenarioMessageKey.NUMBERED_COPY_NAME
      : ScenarioMessageKey.COPY_NAME
    const number = Number(suffix?.[1] ?? 1) + 1
    const suffixLength = translate(key, { name: '', number }).length
    const baseName = originalName
      .slice(0, suffix?.index)
      .slice(0, NAME_MAX_LENGTH - suffixLength)

    return translate(key, { name: baseName, number })
  }

  const saveCopy = ({ name: originalName }: OpenedScenario) => {
    const copyName = name === originalName ? toCopyName(name) : name

    return submit(() => saveScenario(copyName, plantings))
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1 text-sm">
      {isOutdated && (
        <div className="flex flex-col gap-1 rounded bg-amber-50 px-2 py-1">
          <p>
            {translate(ScenarioMessageKey.OUTDATED_BASELINE, {
              saved: openedScenario.baselineVersionId,
              current: currentBaselineId,
            })}
          </p>
          <button
            type="button"
            onClick={() => recalculate(openedScenario)}
            disabled={isSubmitDisabled}
            className="rounded border border-amber-600 px-2 py-1 font-medium hover:bg-amber-100 disabled:border-gray-300 disabled:text-gray-400"
          >
            {translate(ScenarioMessageKey.RECALCULATE, {
              current: currentBaselineId,
            })}
          </button>
        </div>
      )}

      <input
        type="text"
        value={name}
        maxLength={NAME_MAX_LENGTH}
        onChange={(event) => setTypedName(event.target.value)}
        aria-label={translate(ScenarioMessageKey.SAVE_NAME_LABEL)}
        placeholder={translate(ScenarioMessageKey.SAVE_NAME_LABEL)}
        className="rounded border border-gray-300 px-2 py-1"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="flex-1 rounded bg-green-700 px-3 py-1 font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
        >
          {translate(ScenarioMessageKey.SAVE)}
        </button>
        {openedScenario && (
          <button
            type="button"
            onClick={() => saveCopy(openedScenario)}
            disabled={isSubmitDisabled}
            className="rounded border border-green-700 px-3 py-1 text-green-800 hover:bg-green-50 disabled:border-gray-300 disabled:text-gray-400"
          >
            {translate(ScenarioMessageKey.SAVE_AS_NEW)}
          </button>
        )}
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
