export function toBoolean(value: unknown): unknown {
  if (value === 'true') {
    return true
  }

  if (value === 'false') {
    return false
  }

  return value
}
