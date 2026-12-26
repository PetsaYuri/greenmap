'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { CrownShareInputProps } from './interfaces/crown-share-input-props.interface'

function parseCrownShare(text: string | undefined): number | null | undefined {
  if (text === undefined || text.trim() === '') {
    return null
  }

  const value = Number(text.replace(',', '.'))

  return Number.isFinite(value) && value >= 0 && value <= 1 ? value : undefined
}

function toText(value: number | null): string | undefined {
  return value === null ? undefined : String(value)
}

export function CrownShareInput({ value, onChange }: CrownShareInputProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const [text, setText] = useState(toText(value))
  const isInvalid = parseCrownShare(text) === undefined

  return (
    <label className="flex flex-col gap-1">
      <span className="text-gray-600">
        {translate(ScenarioMessageKey.CROWN_SHARE_LABEL)}
      </span>
      <input
        type="text"
        inputMode="decimal"
        value={text ?? ''}
        placeholder={translate(ScenarioMessageKey.CROWN_SHARE_PLACEHOLDER)}
        aria-invalid={isInvalid}
        onChange={(event) => {
          const crownShare = parseCrownShare(event.target.value)

          setText(event.target.value)

          if (crownShare !== undefined) {
            onChange(crownShare)
          }
        }}
        onBlur={() => {
          if (isInvalid) {
            setText(toText(value))
          }
        }}
        className={`rounded border bg-white px-2 py-1 ${isInvalid ? 'border-red-600' : 'border-gray-300'}`}
      />
      {isInvalid && (
        <span className="text-red-700">
          {translate(ScenarioMessageKey.CROWN_SHARE_INVALID)}
        </span>
      )}
    </label>
  )
}
