'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useMap } from 'react-leaflet'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { GreenAreaMessageKey } from '@/utils/i18n/enums/green-area-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { deleteGreenArea } from '../api/delete-green-area'
import { GREEN_TYPE_MESSAGE_KEYS } from '../constants/green-type-message-keys'
import type { GreenAreaActions } from '../interfaces/green-area-actions.interface'
import type { GreenAreaPopupProps } from './interfaces/green-area-popup-props.interface'

export function GreenAreaPopup({ properties, actions }: GreenAreaPopupProps) {
  const translate = useTranslations(TranslationNamespace.GREEN_AREA)
  const map = useMap()
  const [isRemoving, setIsRemoving] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null

  const handleEdit = ({ onEdit }: GreenAreaActions) => {
    map.closePopup()
    onEdit(properties)
  }

  async function remove({ onRemoved }: GreenAreaActions) {
    const confirmation = translate(GreenAreaMessageKey.REMOVE_CONFIRMATION, {
      name: properties.name,
    })

    if (!window.confirm(confirmation)) {
      return
    }

    setIsRemoving(true)
    setError(null)

    try {
      await deleteGreenArea(properties.id)
      map.closePopup()
      onRemoved(properties.id)
    } catch (removeError) {
      setError(removeError)
      setIsRemoving(false)
    }
  }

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

      {actions && (
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => handleEdit(actions)}
            className="rounded border border-gray-300 px-2 py-1 hover:bg-gray-100"
          >
            {translate(GreenAreaMessageKey.EDIT)}
          </button>
          <button
            type="button"
            onClick={() => void remove(actions)}
            disabled={isRemoving}
            className="rounded px-2 py-1 text-red-700 hover:bg-red-50 disabled:text-gray-400"
          >
            {translate(GreenAreaMessageKey.REMOVE)}
          </button>
        </div>
      )}

      {error !== null && (
        <div role="alert" className="mt-1 text-red-700">
          {errorDetails
            ? translate(GreenAreaMessageKey.REJECTED, {
                details: errorDetails,
              })
            : translate(GreenAreaMessageKey.FAILED)}
        </div>
      )}
    </div>
  )
}
