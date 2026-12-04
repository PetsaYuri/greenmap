export function toNumberArray(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value
  }

  return value
    .split(',')
    .map((part) => (part.trim() === '' ? NaN : Number(part)))
}
