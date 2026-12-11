import { getPercentile } from './get-percentile.js'

export function getMedianError(sample: number[], fullMedian: number): number {
  return (Math.abs(getPercentile(sample, 0.5) - fullMedian) / fullMedian) * 100
}
