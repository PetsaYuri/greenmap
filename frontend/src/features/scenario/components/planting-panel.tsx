'use client'

import { useTranslations } from 'next-intl'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { PlantingPanelProps } from './interfaces/planting-panel-props.interface'
import { PlantingItem } from './planting-item'
import { ScenarioCalculationControl } from './scenario-calculation-control'
import { ScenarioSaveControl } from './scenario-save-control'

export function PlantingPanel({
  plantings,
  plantableGeometries,
  plantingAreas,
  selectedPlantingId,
  overlappingPlantingIds,
  calculationState,
  invalidPlantingIds,
  onPlantingSelect,
  onPlantingUpdate,
  onPlantingRemove,
}: PlantingPanelProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const overlappingNumbers = plantings
    .map(({ id }, index) => (overlappingPlantingIds.has(id) ? index + 1 : null))
    .filter((number) => number !== null)
  const excludedNumbers = plantings
    .map(({ id }, index) => (invalidPlantingIds.has(id) ? index + 1 : null))
    .filter((number) => number !== null)

  return (
    <section className="flex max-h-full w-80 flex-col gap-2 rounded bg-white p-3 text-base text-gray-900 shadow">
      <h2 className="font-semibold">{translate(ScenarioMessageKey.TITLE)}</h2>

      {plantings.length === 0 && (
        <p className="text-gray-600">
          {translate(ScenarioMessageKey.EMPTY_HINT)}
        </p>
      )}

      {overlappingNumbers.length > 0 && (
        <p role="alert" className="rounded bg-red-50 px-2 py-1 text-red-700">
          {translate(ScenarioMessageKey.OVERLAP_WARNING, {
            numbers: overlappingNumbers.join(', '),
          })}
        </p>
      )}

      {plantings.length > 0 && (
        <ol className="flex min-h-0 flex-col gap-2 overflow-y-auto">
          {plantings.map((planting, index) => (
            <PlantingItem
              key={planting.id}
              planting={planting}
              plantableGeometry={plantableGeometries.get(planting.id) ?? null}
              plantableAreaSquareMeters={plantingAreas.get(planting.id) ?? null}
              isAreaPending={
                calculationState.isCalculating &&
                !invalidPlantingIds.has(planting.id)
              }
              number={index + 1}
              isSelected={planting.id === selectedPlantingId}
              isOverlapping={overlappingPlantingIds.has(planting.id)}
              onSelect={() =>
                onPlantingSelect(
                  planting.id === selectedPlantingId ? null : planting.id,
                )
              }
              onUpdate={(changes) => onPlantingUpdate(planting.id, changes)}
              onRemove={() => onPlantingRemove(planting.id)}
            />
          ))}
        </ol>
      )}

      {plantings.length > 0 && (
        <>
          <ScenarioCalculationControl
            calculationState={calculationState}
            excludedNumbers={excludedNumbers}
          />
          <ScenarioSaveControl
            plantings={plantings}
            canSave={
              invalidPlantingIds.size === 0 &&
              calculationState.calculation !== null
            }
          />
        </>
      )}
    </section>
  )
}
