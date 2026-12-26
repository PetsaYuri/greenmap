'use client'

import { useTranslations } from 'next-intl'
import '@/features/cell/styles/cell.css'
import { BarkGroup } from '@/shared/enums/bark-group'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { BARK_GROUP_MESSAGE_KEYS } from '../constants/bark-group-message-keys'
import { BIO_CLASS_BOUNDARIES } from '../constants/bio-class-boundaries'
import { ORGANISM_GROUP_MESSAGE_KEYS } from '../constants/organism-group-message-keys'
import '../styles/bio-indication.css'
import type { BioLegendProps } from './interfaces/bio-legend-props.interface'

export function BioLegend({
  organismGroup,
  barkGroup,
  onBarkGroupChange,
}: BioLegendProps) {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const boundaries = BIO_CLASS_BOUNDARIES[organismGroup]

  return (
    <div className="flex flex-col gap-2 text-base text-gray-900">
      <label className="flex flex-col gap-1">
        <span className="font-semibold">
          {translate(BioIndicationMessageKey.BARK_GROUP)}
        </span>
        <select
          value={barkGroup}
          onChange={(event) =>
            onBarkGroupChange(event.target.value as BarkGroup)
          }
          className="rounded border border-gray-300 bg-white px-2 py-1"
        >
          {Object.values(BarkGroup).map((value) => (
            <option key={value} value={value}>
              {translate(BARK_GROUP_MESSAGE_KEYS[value])}
            </option>
          ))}
        </select>
      </label>

      <div>
        <div className="mb-1 font-semibold">
          {translate(ORGANISM_GROUP_MESSAGE_KEYS[organismGroup].legend)}
        </div>
        <ul className="flex flex-col gap-1">
          {boundaries.map((boundary, index) => (
            <li key={boundary} className="flex items-center gap-2">
              <span
                className={`cell-swatch bio-swatch-class-${index} h-4 w-6 rounded-sm`}
              />
              {index === boundaries.length - 1
                ? `${boundary}+`
                : `${boundary} – ${boundaries[index + 1]}`}
            </li>
          ))}
          <li className="flex items-center gap-2">
            <span className="cell-swatch cell-swatch-no-data h-4 w-6 rounded-sm" />
            {translate(BioIndicationMessageKey.NOT_ENOUGH_DATA)}
          </li>
        </ul>
      </div>
    </div>
  )
}
