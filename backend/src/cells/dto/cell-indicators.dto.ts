import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class CellIndicatorsDto {
  @Expose({ name: 'greening_share', toPlainOnly: true })
  @ApiProperty({
    name: 'greening_share',
    type: Number,
    description: 'Greening share G, %',
    example: 24.5,
  })
  greeningShare: number

  @Expose({ name: 'crown_cover', toPlainOnly: true })
  @ApiProperty({
    name: 'crown_cover',
    type: Number,
    description: 'Crown cover T, %',
    example: 12.3,
  })
  crownCover: number

  @Expose({ name: 'access_share', toPlainOnly: true })
  @ApiProperty({
    name: 'access_share',
    type: Number,
    nullable: true,
    description:
      'Share of buildings with a green area within the access radius A, %, null without buildings',
    example: 87.5,
  })
  accessShare: number | null

  @ApiProperty({
    type: Number,
    description: 'Summer cooling C, °C',
    example: 0.62,
  })
  cooling: number

  @Expose({ name: 'co2_absorption', toPlainOnly: true })
  @ApiProperty({
    name: 'co2_absorption',
    type: Number,
    description: 'Annual CO₂ absorption Q, t/year',
    example: 123,
  })
  co2Absorption: number

  @Expose({ name: 'pollutant_removal', toPlainOnly: true })
  @ApiProperty({
    name: 'pollutant_removal',
    type: Number,
    description: 'Annual pollutant removal Z, t/year',
    example: 1.23,
  })
  pollutantRemoval: number

  @Expose({ name: 'crown_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'crown_area_square_meters',
    type: Number,
    description: 'Crown area ΣK',
    example: 123000,
  })
  crownAreaSquareMeters: number

  @Expose({ name: 'green_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'green_area_square_meters',
    type: Number,
    description: 'Area of green areas inside the cell',
    example: 245000,
  })
  greenAreaSquareMeters: number

  @Expose({ name: 'buildings_total', toPlainOnly: true })
  @ApiProperty({ name: 'buildings_total', type: Number, example: 240 })
  buildingsTotal: number

  @Expose({ name: 'buildings_with_access', toPlainOnly: true })
  @ApiProperty({ name: 'buildings_with_access', type: Number, example: 210 })
  buildingsWithAccess: number
}
