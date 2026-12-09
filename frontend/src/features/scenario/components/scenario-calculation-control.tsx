'use client'

import { useTranslations } from 'next-intl'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ScenarioCalculationControlProps } from './interfaces/scenario-calculation-control-props.interface'

export function ScenarioCalculationControl({
  calculationState: { calculation, error, isCalculating, retry },
  excludedNumbers,
}: ScenarioCalculationControlProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const errorDetails = error instanceof ApiResponseError ? error.details : null

  const renderStatus = () => {
    if (isCalculating) {
      return (
        <p role="status" className="text-sm text-gray-700">
          {translate(ScenarioMessageKey.CALCULATING)}
        </p>
      )
    }

    if (error !== null) {
      return (
        <p role="alert" className="text-sm text-red-700">
          {errorDetails ? (
            translate(ScenarioMessageKey.CALCULATION_REJECTED, {
              details: errorDetails,
            })
          ) : (
            <>
              {translate(ScenarioMessageKey.CALCULATION_FAILED)}{' '}
              <button type="button" onClick={retry} className="underline">
                {translate(ScenarioMessageKey.RETRY)}
              </button>
            </>
          )}
        </p>
      )
    }

    if (calculation) {
      return (
        <p role="status" className="text-sm text-gray-700">
          {translate(ScenarioMessageKey.CALCULATION_DONE, {
            count: calculation.cells.length,
          })}
        </p>
      )
    }

    return null
  }

  return (
    <div className="flex flex-col gap-1">
      {excludedNumbers.length > 0 && (
        <p className="text-sm text-gray-600">
          {translate(ScenarioMessageKey.EXCLUDED_PLANTINGS, {
            count: excludedNumbers.length,
            numbers: excludedNumbers.join(', '),
          })}
        </p>
      )}
      {renderStatus()}
    </div>
  )
}
