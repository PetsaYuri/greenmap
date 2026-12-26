export function getRelativeUncertainty(
  nominal: number,
  minValue: number | null,
  maxValue: number | null,
): number {
  if (nominal === 0 || minValue === null || maxValue === null) {
    return 0
  }

  return (maxValue - minValue) / (2 * Math.abs(nominal))
}
