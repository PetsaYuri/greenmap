export interface CheckedPlanting {
  position: number
  isValid: boolean
  invalidReason: string
  areaInCity: number
  overlappingPositions: number[] | null
}
