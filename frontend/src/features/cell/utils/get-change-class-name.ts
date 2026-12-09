export function getChangeClassName(delta: number): string {
  if (delta > 0) {
    return 'text-green-700'
  }

  return delta < 0 ? 'text-red-700' : 'text-gray-600'
}
