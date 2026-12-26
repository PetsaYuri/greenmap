import { STABILITY_SAMPLE_COUNT } from '../constants/stability-check.js'
import { getMedianError } from './get-median-error.js'

export function getSampleErrors(
  values: number[],
  fullMedian: number,
  share: number,
  random: () => number,
): number[] {
  const sampleSize = Math.round(values.length * share)

  return Array.from({ length: STABILITY_SAMPLE_COUNT }, () => {
    const remaining = [...values]
    const sample = Array.from(
      { length: sampleSize },
      () => remaining.splice(Math.floor(random() * remaining.length), 1)[0],
    )

    return getMedianError(sample, fullMedian)
  })
}
