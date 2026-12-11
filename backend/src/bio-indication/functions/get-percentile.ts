export function getPercentile(values: number[], share: number): number {
  const sorted = [...values].sort((first, second) => first - second)
  const position = (sorted.length - 1) * share
  const lower = Math.floor(position)
  const upper = Math.ceil(position)

  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower)
}
