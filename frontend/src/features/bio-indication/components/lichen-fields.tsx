'use client'

import { useTranslations } from 'next-intl'
import { SURVEY_GRID_SQUARES } from '@/shared/constants/survey-grid-squares'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { LichenDraft } from '../interfaces/lichen-draft.interface'
import type { LichenFieldsProps } from './interfaces/lichen-fields-props.interface'

export function LichenFields({ lichens, onChange }: LichenFieldsProps) {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)

  const addLichen = () =>
    onChange([...lichens, { id: crypto.randomUUID(), name: '', squares: '' }])

  const updateLichen = (id: string, changes: Partial<LichenDraft>) =>
    onChange(
      lichens.map((lichen) =>
        lichen.id === id ? { ...lichen, ...changes } : lichen,
      ),
    )

  const removeLichen = (id: string) =>
    onChange(lichens.filter((lichen) => lichen.id !== id))

  return (
    <div className="flex flex-col gap-2">
      <p className="text-gray-600">
        {translate(BioIndicationMessageKey.LICHEN_HINT)}
      </p>
      {lichens.map(({ id, name, squares }) => (
        <div key={id} className="flex gap-2">
          <input
            type="text"
            required
            value={name}
            onChange={(event) => updateLichen(id, { name: event.target.value })}
            aria-label={translate(BioIndicationMessageKey.LICHEN_NAME)}
            placeholder={translate(BioIndicationMessageKey.LICHEN_NAME)}
            className="min-w-0 flex-1 rounded border border-gray-300 px-2 py-1"
          />
          <input
            type="number"
            required
            min={1}
            max={SURVEY_GRID_SQUARES}
            value={squares}
            onChange={(event) =>
              updateLichen(id, { squares: event.target.value })
            }
            aria-label={translate(BioIndicationMessageKey.SQUARES)}
            placeholder={translate(BioIndicationMessageKey.SQUARES)}
            className="w-24 rounded border border-gray-300 px-2 py-1"
          />
          <button
            type="button"
            onClick={() => removeLichen(id)}
            aria-label={translate(BioIndicationMessageKey.REMOVE_LICHEN)}
            className="rounded border border-gray-300 px-2 hover:bg-gray-100"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addLichen}
        className="self-start rounded border border-green-700 px-3 py-1 text-green-800 hover:bg-green-50"
      >
        {translate(BioIndicationMessageKey.ADD_LICHEN)}
      </button>
    </div>
  )
}
