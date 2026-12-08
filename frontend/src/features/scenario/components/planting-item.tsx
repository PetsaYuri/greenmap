'use client'

import { area } from '@turf/area'
import { useTranslations } from 'next-intl'
import { GREEN_TYPE_MESSAGE_KEYS } from '@/features/green-area/constants/green-type-message-keys'
import { AgeCategory } from '@/shared/enums/age-category'
import { GreenType } from '@/shared/enums/green-type'
import { SQUARE_METERS_PER_HECTARE } from '@/utils/constants/square-meters-per-hectare'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { AGE_CATEGORY_MESSAGE_KEYS } from '../constants/age-category-message-keys'
import { CrownShareInput } from './crown-share-input'
import type { PlantingItemProps } from './interfaces/planting-item-props.interface'

export function PlantingItem({
  planting,
  number,
  isSelected,
  isOverlapping,
  onSelect,
  onUpdate,
  onRemove,
}: PlantingItemProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const translateGreenArea = useTranslations(TranslationNamespace.GREEN_AREA)
  const areaSquareMeters = area(planting.geometry)
  const formattedArea =
    areaSquareMeters < SQUARE_METERS_PER_HECTARE
      ? translate(ScenarioMessageKey.AREA_SQUARE_METERS, {
          value: Math.round(areaSquareMeters),
        })
      : translate(ScenarioMessageKey.AREA_HECTARES, {
          value:
            Math.round((areaSquareMeters / SQUARE_METERS_PER_HECTARE) * 100) /
            100,
        })

  return (
    <li
      className={`rounded border p-2 ${isOverlapping ? 'border-red-600' : isSelected ? 'border-gray-900' : 'border-gray-200'}`}
    >
      <header className="mb-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={isSelected}
          className="text-left font-semibold hover:underline"
        >
          {translate(ScenarioMessageKey.PLANTING_TITLE, { number })}
        </button>
        <button
          type="button"
          onClick={onRemove}
          className="rounded px-2 text-red-700 hover:bg-red-50"
        >
          {translate(ScenarioMessageKey.REMOVE)}
        </button>
      </header>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <span className="text-gray-600">
            {translate(ScenarioMessageKey.AREA_LABEL)}
          </span>
          <span className="font-medium">{formattedArea}</span>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-gray-600">
            {translate(ScenarioMessageKey.TYPE_LABEL)}
          </span>
          <select
            value={planting.type}
            onChange={(event) =>
              onUpdate({ type: event.target.value as GreenType })
            }
            className="rounded border border-gray-300 bg-white px-2 py-1"
          >
            {Object.values(GreenType).map((greenType) => (
              <option key={greenType} value={greenType}>
                {translateGreenArea(GREEN_TYPE_MESSAGE_KEYS[greenType])}
              </option>
            ))}
          </select>
        </label>

        <CrownShareInput
          value={planting.crown_share ?? null}
          onChange={(crownShare) => onUpdate({ crown_share: crownShare })}
        />

        <label className="flex flex-col gap-1">
          <span className="text-gray-600">
            {translate(ScenarioMessageKey.AGE_LABEL)}
          </span>
          <select
            value={planting.age}
            onChange={(event) =>
              onUpdate({ age: event.target.value as AgeCategory })
            }
            className="rounded border border-gray-300 bg-white px-2 py-1"
          >
            {Object.values(AgeCategory).map((ageCategory) => (
              <option key={ageCategory} value={ageCategory}>
                {translate(AGE_CATEGORY_MESSAGE_KEYS[ageCategory])}
              </option>
            ))}
          </select>
        </label>
      </div>
    </li>
  )
}
