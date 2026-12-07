export function isPosition(value: unknown): boolean {
  if (!Array.isArray(value) || value.length < 2 || value.length > 3) {
    return false
  }

  const [longitude, latitude] = value as unknown[]

  return (
    value.every((coordinate) => Number.isFinite(coordinate)) &&
    Math.abs(longitude as number) <= 180 &&
    Math.abs(latitude as number) <= 90
  )
}
