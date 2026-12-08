'use client'

import { useTranslations } from 'next-intl'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ScenarioCalculationControlProps } from './interfaces/scenario-calculation-control-props.interface'

export function ScenarioCalculationControl({
  calculationState: { calculation, error, isCalculating, calculate },
  isBlocked,
}: ScenarioCalculationControlProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const errorDetails = error instanceof ApiResponseError ? error.details : null

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={calculate}
        disabled={isBlocked || isCalculating}
        className="rounded bg-green-700 px-3 py-1.5 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
      >
        {translate(
          isCalculating
            ? ScenarioMessageKey.CALCULATING
            : ScenarioMessageKey.CALCULATE,
        )}
      </button>

      {isBlocked && (
        <p className="text-xs text-gray-600">
          {translate(ScenarioMessageKey.CALCULATE_BLOCKED)}
        </p>
      )}

      {calculation && (
        <p role="status" className="text-xs text-gray-700">
          {translate(ScenarioMessageKey.CALCULATION_DONE, {
            count: calculation.cells.length,
          })}
        </p>
      )}

      {error !== null && (
        <p role="alert" className="text-xs text-red-700">
          {errorDetails
            ? translate(ScenarioMessageKey.CALCULATION_REJECTED, {
                details: errorDetails,
              })
            : translate(ScenarioMessageKey.CALCULATION_FAILED)}
        </p>
      )}
    </div>
  )
}
