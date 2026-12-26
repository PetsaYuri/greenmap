export interface ScenarioCellRow {
  cellId: number
  inspireCode: string
  areaSquareMeters: number
  greenAreaDelta: number
  replacedArea: number
  crownOnFreeLand: number
  crownOnReplacedLand: number
  crownAreaDelta: number
  buildingsGainingAccess: number
  greeningShare: number
  crownCover: number
  accessShare: number | null
  cooling: number
  co2Absorption: number
  pollutantRemoval: number
  greeningShareDelta: number
  crownCoverDelta: number
  accessShareDelta: number | null
  coolingDelta: number
  co2AbsorptionDelta: number
  pollutantRemovalDelta: number
}
