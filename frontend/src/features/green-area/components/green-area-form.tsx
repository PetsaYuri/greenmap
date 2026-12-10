'use client'

import { useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { CrownShareInput } from '@/features/scenario/components/crown-share-input'
import { AGE_CATEGORY_MESSAGE_KEYS } from '@/features/scenario/constants/age-category-message-keys'
import { AgeCategory } from '@/shared/enums/age-category'
import { GreenType } from '@/shared/enums/green-type'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { GreenAreaMessageKey } from '@/utils/i18n/enums/green-area-message-key.enum'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { createGreenArea } from '../api/create-green-area'
import { updateGreenArea } from '../api/update-green-area'
import { GREEN_TYPE_MESSAGE_KEYS } from '../constants/green-type-message-keys'
import type { GreenAreaFormProps } from './interfaces/green-area-form-props.interface'

export function GreenAreaForm({
  greenArea,
  geometry,
  onSaved,
  onCancel,
}: GreenAreaFormProps) {
  const translate = useTranslations(TranslationNamespace.GREEN_AREA)
  const translateScenario = useTranslations(TranslationNamespace.SCENARIO)
  const [name, setName] = useState(greenArea?.name ?? '')
  const [type, setType] = useState(greenArea?.type ?? GreenType.PARK)
  const [age, setAge] = useState(greenArea?.age ?? AgeCategory.MATURE)
  const [crownShare, setCrownShare] = useState(greenArea?.crown_share ?? null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null

  async function save() {
    setIsSaving(true)
    setError(null)

    const fields = { name, type, age, crown_share: crownShare }

    try {
      onSaved(
        greenArea
          ? await updateGreenArea(greenArea.id, fields)
          : await createGreenArea({ ...fields, geometry: geometry! }),
      )
    } catch (saveError) {
      setError(saveError)
      setIsSaving(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void save()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <h2 className="font-semibold">
        {translate(
          greenArea
            ? GreenAreaMessageKey.EDIT_TITLE
            : GreenAreaMessageKey.NEW_TITLE,
        )}
      </h2>

      <label className="flex flex-col gap-1">
        <span className="text-gray-600">
          {translate(GreenAreaMessageKey.NAME_LABEL)}
        </span>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded border border-gray-300 px-2 py-1"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-gray-600">
          {translate(GreenAreaMessageKey.TYPE_LABEL)}
        </span>
        <select
          value={type}
          onChange={(event) => setType(event.target.value as GreenType)}
          className="rounded border border-gray-300 bg-white px-2 py-1"
        >
          {Object.values(GreenType).map((greenType) => (
            <option key={greenType} value={greenType}>
              {translate(GREEN_TYPE_MESSAGE_KEYS[greenType])}
            </option>
          ))}
        </select>
      </label>

      <CrownShareInput value={crownShare} onChange={setCrownShare} />

      <label className="flex flex-col gap-1">
        <span className="text-gray-600">
          {translateScenario(ScenarioMessageKey.AGE_LABEL)}
        </span>
        <select
          value={age}
          onChange={(event) => setAge(event.target.value as AgeCategory)}
          className="rounded border border-gray-300 bg-white px-2 py-1"
        >
          {Object.values(AgeCategory).map((ageCategory) => (
            <option key={ageCategory} value={ageCategory}>
              {translateScenario(AGE_CATEGORY_MESSAGE_KEYS[ageCategory])}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSaving || !name.trim()}
          className="flex-1 rounded bg-green-700 px-3 py-1 font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
        >
          {translate(GreenAreaMessageKey.SAVE)}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-gray-300 px-3 py-1 hover:bg-gray-100"
        >
          {translate(GreenAreaMessageKey.CANCEL)}
        </button>
      </div>

      {error !== null && (
        <p role="alert" className="text-red-700">
          {errorDetails
            ? translate(GreenAreaMessageKey.REJECTED, {
                details: errorDetails,
              })
            : translate(GreenAreaMessageKey.FAILED)}
        </p>
      )}
    </form>
  )
}
