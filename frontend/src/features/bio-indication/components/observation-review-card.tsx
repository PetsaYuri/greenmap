'use client'

import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { SURVEY_GRID_SQUARES } from '@/shared/constants/survey-grid-squares'
import { ObservationStatus } from '@/shared/enums/observation-status'
import { OrganismGroup } from '@/shared/enums/organism-group'
import type { ReviewObservationRequest } from '@/shared/interfaces/review-observation-request.interface'
import { ApiResponseError } from '@/utils/errors/api-response.error'
import { BioIndicationMessageKey } from '@/utils/i18n/enums/bio-indication-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { reviewObservation } from '../api/review-observation'
import { toTreeSpeciesLabel } from '../utils/to-tree-species-label'
import type { ObservationReviewCardProps } from './interfaces/observation-review-card-props.interface'
import { LichenFields } from './lichen-fields'

const INPUT_CLASS_NAME = 'rounded border border-gray-300 px-2 py-1'

export function ObservationReviewCard({
  observation,
  treeSpecies,
  onReviewed,
}: ObservationReviewCardProps) {
  const translate = useTranslations(TranslationNamespace.BIO_INDICATION)
  const locale = useLocale()
  const [treeSpeciesId, setTreeSpeciesId] = useState(
    observation.tree_species.id,
  )
  const [lichens, setLichens] = useState(() =>
    observation.lichen_species.map(({ name, squares }) => ({
      id: crypto.randomUUID(),
      name,
      squares: String(squares),
    })),
  )
  const [mossSquares, setMossSquares] = useState(
    String(observation.moss_squares),
  )
  const [rejectionReason, setRejectionReason] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const errorDetails = error instanceof ApiResponseError ? error.details : null
  const isLichenSurvey = observation.organism_group === OrganismGroup.LICHENS

  async function submit(request: ReviewObservationRequest) {
    setIsSaving(true)
    setError(null)

    try {
      await reviewObservation(observation.id, request)
      onReviewed()
    } catch (reviewError) {
      setError(reviewError)
      setIsSaving(false)
    }
  }

  function handleConfirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void submit({
      status: ObservationStatus.CONFIRMED,
      tree_species_id: treeSpeciesId,
      ...(isLichenSurvey
        ? {
            lichen_species: lichens.map(({ name, squares }) => ({
              name,
              squares: Number(squares),
            })),
          }
        : { moss_squares: Number(mossSquares) }),
    })
  }

  function handleReject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void submit({
      status: ObservationStatus.REJECTED,
      rejection_reason: rejectionReason,
    })
  }

  return (
    <article className="flex flex-col gap-3 rounded bg-white p-4 shadow">
      <h2 className="font-semibold">
        {translate(
          isLichenSurvey
            ? BioIndicationMessageKey.LICHENS
            : BioIndicationMessageKey.MOSSES,
        )}
        , {observation.observed_on}
      </h2>
      <p className="text-gray-600">
        {translate(BioIndicationMessageKey.PLACE, {
          latitude: observation.latitude.toFixed(5),
          longitude: observation.longitude.toFixed(5),
          accuracy: observation.accuracy_meters,
        })}
      </p>
      <p className="text-gray-600">
        {translate(BioIndicationMessageKey.TRUNK_GIRTH)}:{' '}
        {observation.trunk_girth_cm}
      </p>
      {observation.is_near_border && (
        <p className="rounded bg-amber-50 px-2 py-1">
          {translate(BioIndicationMessageKey.NEAR_BORDER)}
        </p>
      )}
      {observation.is_possible_duplicate && (
        <p className="rounded bg-amber-50 px-2 py-1">
          {translate(BioIndicationMessageKey.POSSIBLE_DUPLICATE)}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2">
        {observation.photos.map((photo, index) => (
          <Image
            key={index}
            src={photo}
            alt={translate(BioIndicationMessageKey.PHOTO, {
              number: index + 1,
            })}
            width={640}
            height={480}
            unoptimized
            className="h-auto w-full rounded"
          />
        ))}
      </div>

      <form onSubmit={handleConfirm} className="flex flex-col gap-2">
        <label className="flex flex-col gap-1">
          {translate(BioIndicationMessageKey.TREE_SPECIES)}
          <select
            value={treeSpeciesId}
            onChange={(event) => setTreeSpeciesId(Number(event.target.value))}
            className={INPUT_CLASS_NAME}
          >
            {treeSpecies.map((species) => (
              <option key={species.id} value={species.id}>
                {toTreeSpeciesLabel(species, locale)}
              </option>
            ))}
          </select>
        </label>
        {isLichenSurvey ? (
          <LichenFields lichens={lichens} onChange={setLichens} />
        ) : (
          <label className="flex flex-col gap-1">
            {translate(BioIndicationMessageKey.MOSS_SQUARES, {
              total: SURVEY_GRID_SQUARES,
            })}
            <input
              type="number"
              required
              min={0}
              max={SURVEY_GRID_SQUARES}
              value={mossSquares}
              onChange={(event) => setMossSquares(event.target.value)}
              className={INPUT_CLASS_NAME}
            />
          </label>
        )}
        <button
          type="submit"
          disabled={isSaving}
          className="rounded bg-green-700 px-3 py-1 font-medium text-white hover:bg-green-800 disabled:bg-gray-400"
        >
          {translate(BioIndicationMessageKey.CONFIRM)}
        </button>
      </form>

      <form onSubmit={handleReject} className="flex gap-2">
        <input
          type="text"
          required
          value={rejectionReason}
          onChange={(event) => setRejectionReason(event.target.value)}
          aria-label={translate(BioIndicationMessageKey.REJECTION_REASON)}
          placeholder={translate(BioIndicationMessageKey.REJECTION_REASON)}
          className={`${INPUT_CLASS_NAME} min-w-0 flex-1`}
        />
        <button
          type="submit"
          disabled={isSaving}
          className="rounded border border-red-700 px-3 py-1 text-red-700 hover:bg-red-50 disabled:border-gray-300 disabled:text-gray-400"
        >
          {translate(BioIndicationMessageKey.REJECT)}
        </button>
      </form>

      {error !== null && (
        <p role="alert" className="text-red-700">
          {errorDetails
            ? translate(BioIndicationMessageKey.REVIEW_REJECTED, {
                details: errorDetails,
              })
            : translate(BioIndicationMessageKey.REVIEW_FAILED)}
        </p>
      )}
    </article>
  )
}
