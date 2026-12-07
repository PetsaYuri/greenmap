import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity({ name: 'cell_indicator' })
export class CellIndicatorEntity {
  @PrimaryColumn({ name: 'baseline_version_id', type: 'integer' })
  baselineVersionId: number

  @PrimaryColumn({ name: 'cell_id', type: 'integer' })
  cellId: number

  @Column({ name: 'greening_share', type: 'double precision' })
  greeningShare: number

  @Column({ name: 'crown_cover', type: 'double precision' })
  crownCover: number

  @Column({ name: 'access_share', type: 'double precision', nullable: true })
  accessShare: number | null

  @Column({ type: 'double precision' })
  cooling: number

  @Column({ name: 'co2_absorption', type: 'double precision' })
  co2Absorption: number

  @Column({ name: 'pollutant_removal', type: 'double precision' })
  pollutantRemoval: number

  @Column({ name: 'crown_area_square_meters', type: 'double precision' })
  crownAreaSquareMeters: number

  @Column({ name: 'green_area_square_meters', type: 'double precision' })
  greenAreaSquareMeters: number

  @Column({ name: 'buildings_total', type: 'integer' })
  buildingsTotal: number

  @Column({ name: 'buildings_with_access', type: 'integer' })
  buildingsWithAccess: number
}
