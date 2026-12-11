'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { MAX_OBSERVATION_PHOTOS } from '@/shared/constants/max-observation-photos'
import { SURVEY_GRID_SQUARES } from '@/shared/constants/survey-grid-squares'
import { OrganismGroup } from '@/shared/enums/organism-group'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { createObservation } from '../api/create-observation'
import type { LichenDraft } from '../interfaces/lichen-draft.interface'
import type { PointLocation } from '../interfaces/point-location.interface'
import { toLocalDate } from '../utils/to-local-date'
import { toPhotoDataUrl } from '../utils/to-photo-data-url'
import { toTreeSpeciesLabel } from '../utils/to-tree-species-label'
import type { ObservationFormProps } from './interfaces/observation-form-props.interface'
import { LichenFields } from './lichen-fields'
import { LocationMapLoader } from './location-map-loader'

const INPUT_CLASS_NAME = 'rounded border border-gray-300 px-2 py-1'

export function ObservationForm({
  treeSpecies,
  onSaved,
}: ObservationFormProps) {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const locale = useLocale()
  const [location, setLocation] = useState<PointLocation | null>(null)
  const [deviceLocation, setDeviceLocation] = useState<PointLocation | null>(
    null,
  )
  const [accuracy, setAccuracy] = useState('')
  const [isLocationFailed, setIsLocationFailed] = useState(false)
  const [organismGroup, setOrganismGroup] = useState(OrganismGroup.LICHENS)
  const [lichens, setLichens] = useState<LichenDraft[]>([])
  const [photos, setPhotos] = useState<File[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null
  const today = toLocalDate(new Date())

  const readDeviceLocation = () => {
    setIsLocationFailed(false)

    if (!navigator.geolocation) {
      setIsLocationFailed(true)

      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const point = {
          latitude: coords.latitude,
          longitude: coords.longitude,
        }

        setLocation(point)
        setDeviceLocation(point)
        setAccuracy(String(Math.ceil(coords.accuracy)))
      },
      () => setIsLocationFailed(true),
      { enableHighAccuracy: true },
    )
  }

  const selectOnMap = (point: PointLocation) => {
    setLocation(point)
    setDeviceLocation(null)
    setAccuracy('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setIsSaving(true)
    setError(null)

    try {
      await createObservation({
        ...location!,
        accuracy_meters: Number(accuracy),
        observed_on: String(fields.get('observed_on')),
        tree_species_id: Number(fields.get('tree_species_id')),
        trunk_girth_cm: Number(fields.get('trunk_girth_cm')),
        organism_group: organismGroup,
        ...(organismGroup === OrganismGroup.LICHENS
          ? {
              lichen_species: lichens.map(({ name, squares }) => ({
                name,
                squares: Number(squares),
              })),
            }
          : { moss_squares: Number(fields.get('moss_squares')) }),
        photos: await Promise.all(photos.map(toPhotoDataUrl)),
      })
      onSaved()
    } catch (saveError) {
      setError(saveError)
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={readDeviceLocation}
          className="self-start rounded border border-green-700 px-3 py-1 text-green-800 hover:bg-green-50"
        >
          {translate(BioIndicationMessageKey.USE_MY_LOCATION)}
        </button>
        {isLocationFailed && (
          <p role="alert" className="text-red-700">
            {translate(BioIndicationMessageKey.LOCATION_FAILED)}
          </p>
        )}
        <p className="text-gray-600">
          {translate(BioIndicationMessageKey.MAP_HINT)}
        </p>
        <LocationMapLoader
          location={location}
          deviceLocation={deviceLocation}
          onSelect={selectOnMap}
        />
        <label className="flex flex-col gap-1">
          {translate(BioIndicationMessageKey.ACCURACY)}
          <input
            type="number"
            required
            min={1}
            step="any"
            value={accuracy}
            readOnly={deviceLocation !== null}
            onChange={(event) => setAccuracy(event.target.value)}
            className={`${INPUT_CLASS_NAME} read-only:bg-gray-100`}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1">
        {translate(BioIndicationMessageKey.DATE)}
        <input
          type="date"
          name="observed_on"
          required
          defaultValue={today}
          max={today}
          className={INPUT_CLASS_NAME}
        />
      </label>

      <label className="flex flex-col gap-1">
        {translate(BioIndicationMessageKey.TREE_SPECIES)}
        <select
          name="tree_species_id"
          required
          defaultValue=""
          className={INPUT_CLASS_NAME}
        >
          <option value="" disabled>
            {translate(BioIndicationMessageKey.SELECT_TREE_SPECIES)}
          </option>
          {treeSpecies.map((species) => (
            <option key={species.id} value={species.id}>
              {toTreeSpeciesLabel(species, locale)}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        {translate(BioIndicationMessageKey.TRUNK_GIRTH)}
        <input
          type="number"
          name="trunk_girth_cm"
          required
          min={1}
          className={INPUT_CLASS_NAME}
        />
      </label>

      <label className="flex flex-col gap-1">
        {translate(BioIndicationMessageKey.ORGANISM_GROUP)}
        <select
          value={organismGroup}
          onChange={(event) =>
            setOrganismGroup(event.target.value as OrganismGroup)
          }
          className={INPUT_CLASS_NAME}
        >
          <option value={OrganismGroup.LICHENS}>
            {translate(BioIndicationMessageKey.LICHENS)}
          </option>
          <option value={OrganismGroup.MOSSES}>
            {translate(BioIndicationMessageKey.MOSSES)}
          </option>
        </select>
      </label>

      {organismGroup === OrganismGroup.LICHENS ? (
        <LichenFields lichens={lichens} onChange={setLichens} />
      ) : (
        <label className="flex flex-col gap-1">
          {translate(BioIndicationMessageKey.MOSS_SQUARES, {
            total: SURVEY_GRID_SQUARES,
          })}
          <input
            type="number"
            name="moss_squares"
            required
            min={0}
            max={SURVEY_GRID_SQUARES}
            className={INPUT_CLASS_NAME}
          />
        </label>
      )}

      <label className="flex flex-col gap-1">
        {translate(BioIndicationMessageKey.PHOTOS, {
          max: MAX_OBSERVATION_PHOTOS,
        })}
        <input
          type="file"
          accept="image/*"
          multiple
          required
          onChange={(event) => setPhotos(Array.from(event.target.files ?? []))}
          className={INPUT_CLASS_NAME}
        />
      </label>

      {error !== null && (
        <p role="alert" className="text-red-700">
          {errorDetails
            ? translate(BioIndicationMessageKey.REJECTED, {
                details: errorDetails,
              })
            : translate(BioIndicationMessageKey.FAILED)}
        </p>
      )}

      <button
        type="submit"
        disabled={!location || isSaving}
        className="rounded bg-green-700 px-3 py-2 font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
      >
        {translate(BioIndicationMessageKey.SAVE)}
      </button>
    </form>
  )
}
