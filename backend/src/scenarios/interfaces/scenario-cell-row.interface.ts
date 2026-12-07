export interface ScenarioCellRow {
  cellId: number
  inspireCode: string
  greenAreaDelta: number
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
