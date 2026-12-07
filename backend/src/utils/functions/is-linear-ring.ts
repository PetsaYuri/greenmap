import { isPosition } from './is-position.js'

export function isLinearRing(value: unknown): boolean {
  if (!Array.isArray(value) || value.length < 4 || !value.every(isPosition)) {
    return false
  }

  const first = value[0] as number[]
  const last = value[value.length - 1] as number[]

  return first.every((coordinate, index) => coordinate === last[index])
}
