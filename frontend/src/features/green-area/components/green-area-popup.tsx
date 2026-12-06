'use client'

import { useTranslations } from 'next-intl'
import { GreenAreaMessageKey } from '@/utils/i18n/enums/green-area-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { GREEN_TYPE_MESSAGE_KEYS } from '../constants/green-type-message-keys'
import type { GreenAreaPopupProps } from './interfaces/green-area-popup-props.interface'

export function GreenAreaPopup({ properties }: GreenAreaPopupProps) {
  const translate = useTranslations(TranslationNamespace.GREEN_AREA)

  return (
    <div className="text-sm text-gray-900">
      <div className="mb-1 font-semibold">{properties.name}</div>
      <div>
        {translate(GreenAreaMessageKey.TYPE_LABEL)}:{' '}
        {translate(GREEN_TYPE_MESSAGE_KEYS[properties.type])}
      </div>
      <div>
        {translate(GreenAreaMessageKey.AREA_LABEL)}:{' '}
        {translate(GreenAreaMessageKey.AREA_VALUE, {
          value: properties.area_square_meters,
        })}
      </div>
    </div>
  )
}
