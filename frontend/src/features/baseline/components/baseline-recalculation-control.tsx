'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import type { BaselineRecalculation } from '@/shared/interfaces/baseline-recalculation.interface'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { recalculateBaseline } from '../api/recalculate-baseline'
import type { BaselineRecalculationControlProps } from './interfaces/baseline-recalculation-control-props.interface'

export function BaselineRecalculationControl({
  onRecalculated,
}: BaselineRecalculationControlProps) {
  const translate = useTranslations(TranslationNamespace.MAP)
  const [isRunning, setIsRunning] = useState(false)
  const [result, setResult] = useState<BaselineRecalculation | null>(null)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null

  async function recalculate() {
    setIsRunning(true)
    setResult(null)
    setError(null)

    try {
      setResult(await recalculateBaseline())
      onRecalculated()
    } catch (recalculationError) {
      setError(recalculationError)
    }

    setIsRunning(false)
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={() => void recalculate()}
        disabled={isRunning}
        className="rounded border border-green-700 px-3 py-1 text-green-800 hover:bg-green-50 disabled:border-gray-300 disabled:text-gray-400"
      >
        {translate(
          isRunning ? MapMessageKey.RECALCULATING : MapMessageKey.RECALCULATE,
        )}
      </button>

      {result && (
        <p role="status" className="text-green-800">
          {translate(MapMessageKey.RECALCULATION_DONE, {
            count: result.recalculated_cells,
            seconds: result.duration_ms / 1000,
          })}
        </p>
      )}

      {error !== null && (
        <p role="alert" className="text-red-700">
          {errorDetails
            ? translate(MapMessageKey.RECALCULATION_REJECTED, {
                details: errorDetails,
              })
            : translate(MapMessageKey.RECALCULATION_FAILED)}
        </p>
      )}
    </div>
  )
}
