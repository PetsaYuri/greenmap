'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { OrganismGroup } from '@/shared/enums/organism-group'
import { INDICATOR_NUMBER_FORMAT } from '@/utils/constants/indicator-number-format'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { BARK_GROUP_MESSAGE_KEYS } from '../constants/bark-group-message-keys'
import { ORGANISM_GROUP_MESSAGE_KEYS } from '../constants/organism-group-message-keys'
import type { BioDetailsProps } from './interfaces/bio-details-props.interface'

export function BioDetails({ cellId, barkGroup, bioCells }: BioDetailsProps) {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const format = useFormatter()

  if (!bioCells) {
    return null
  }

  const cell = bioCells.cells.find(({ id }) => id === cellId)

  return (
    <div className="mt-3 border-t border-gray-200 pt-2">
      <h3 className="font-semibold">
        {translate(BARK_GROUP_MESSAGE_KEYS[barkGroup])}
      </h3>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        {Object.values(OrganismGroup).map((organismGroup) => {
          const indicator = cell?.[organismGroup] ?? null
          const value = indicator?.value ?? null

          return (
            <div key={organismGroup} className="contents">
              <dt>
                {translate(ORGANISM_GROUP_MESSAGE_KEYS[organismGroup].legend)}
              </dt>
              <dd className="text-right">
                <div className="font-medium">
                  {value === null
                    ? translate(BioIndicationMessageKey.NOT_ENOUGH_DATA)
                    : format.number(value, INDICATOR_NUMBER_FORMAT)}
                </div>
                <div className="text-sm text-gray-600">
                  {translate(BioIndicationMessageKey.TREE_COUNT, {
                    count: indicator?.tree_count ?? 0,
                    min: bioCells.min_trees,
                  })}
                </div>
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
