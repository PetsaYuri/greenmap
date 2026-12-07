import { isLinearRing } from './is-linear-ring.js'

export function isPolygonCoordinates(value: unknown): boolean {
  return Array.isArray(value) && value.length > 0 && value.every(isLinearRing)
}
