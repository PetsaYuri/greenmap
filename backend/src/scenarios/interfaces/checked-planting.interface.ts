export interface CheckedPlanting {
  position: number
  isValid: boolean
  invalidReason: string
  areaInCity: number
  plantableArea: number
  overlappingPositions: number[] | null
}
