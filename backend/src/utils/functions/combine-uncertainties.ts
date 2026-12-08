export function combineUncertainties(uncertainties: number[]): number {
  return Math.sqrt(
    uncertainties.reduce((total, uncertainty) => total + uncertainty ** 2, 0),
  )
}
