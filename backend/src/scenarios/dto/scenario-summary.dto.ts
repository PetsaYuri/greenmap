import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class ScenarioSummaryDto {
  @Expose({ name: 'new_green_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'new_green_area_square_meters',
    type: Number,
    description: 'Green area added outside the existing green areas',
    example: 12000,
  })
  newGreenAreaSquareMeters: number

  @Expose({ name: 'new_crown_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'new_crown_area_square_meters',
    type: Number,
    description: 'Crown area ΔK added by the scenario',
    example: 4800,
  })
  newCrownAreaSquareMeters: number

  @Expose({ name: 'co2_absorption_delta', toPlainOnly: true })
  @ApiProperty({
    name: 'co2_absorption_delta',
    type: Number,
    description: 'Change of the annual CO₂ absorption, t/year',
    example: 4.8,
  })
  co2AbsorptionDelta: number

  @Expose({ name: 'pollutant_removal_delta', toPlainOnly: true })
  @ApiProperty({
    name: 'pollutant_removal_delta',
    type: Number,
    description: 'Change of the annual pollutant removal, t/year',
    example: 0.048,
  })
  pollutantRemovalDelta: number

  @Expose({ name: 'buildings_gaining_access', toPlainOnly: true })
  @ApiProperty({
    name: 'buildings_gaining_access',
    type: Number,
    description: 'Buildings that get a green area within the access radius',
    example: 35,
  })
  buildingsGainingAccess: number
}
