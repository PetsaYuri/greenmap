import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IndicatorChangeDto } from './indicator-change.dto.js'

export class ScenarioCellResultDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @Expose({ name: 'inspire_code', toPlainOnly: true })
  @ApiProperty({ name: 'inspire_code', type: String, example: '1kmN2909E5222' })
  inspireCode: string

  @Expose({ name: 'new_green_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'new_green_area_square_meters',
    type: Number,
    description:
      'New green area ΔG: the part of the plantings on free land, m²',
    example: 5200,
  })
  newGreenAreaSquareMeters: number

  @Expose({ name: 'replaced_green_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'replaced_green_area_square_meters',
    type: Number,
    description:
      'The part of the plantings over existing green areas, which adds no green area, m²',
    example: 800,
  })
  replacedGreenAreaSquareMeters: number

  @Expose({ name: 'crown_on_free_land_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'crown_on_free_land_square_meters',
    type: Number,
    description: 'Crown area added on free land, m²',
    example: 2600,
  })
  crownOnFreeLandSquareMeters: number

  @Expose({ name: 'crown_on_replaced_land_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'crown_on_replaced_land_square_meters',
    type: Number,
    description:
      'Crown area added over existing green areas (only where the new crown share is higher), m²',
    example: 120,
  })
  crownOnReplacedLandSquareMeters: number

  @Expose({ name: 'greening_share', toPlainOnly: true })
  @Type(() => IndicatorChangeDto)
  @ApiProperty({
    name: 'greening_share',
    type: IndicatorChangeDto,
    description: 'Greening share G, %',
  })
  greeningShare: IndicatorChangeDto

  @Expose({ name: 'crown_cover', toPlainOnly: true })
  @Type(() => IndicatorChangeDto)
  @ApiProperty({
    name: 'crown_cover',
    type: IndicatorChangeDto,
    description: 'Crown cover T, %',
  })
  crownCover: IndicatorChangeDto

  @Expose({ name: 'access_share', toPlainOnly: true })
  @Type(() => IndicatorChangeDto)
  @ApiProperty({
    name: 'access_share',
    type: IndicatorChangeDto,
    description:
      'Access to green areas A, %; null values in a cell without buildings',
  })
  accessShare: IndicatorChangeDto

  @Type(() => IndicatorChangeDto)
  @ApiProperty({
    type: IndicatorChangeDto,
    description: 'Summer cooling C, °C',
  })
  cooling: IndicatorChangeDto

  @Expose({ name: 'co2_absorption', toPlainOnly: true })
  @Type(() => IndicatorChangeDto)
  @ApiProperty({
    name: 'co2_absorption',
    type: IndicatorChangeDto,
    description: 'Annual CO₂ absorption Q, t/year',
  })
  co2Absorption: IndicatorChangeDto

  @Expose({ name: 'pollutant_removal', toPlainOnly: true })
  @Type(() => IndicatorChangeDto)
  @ApiProperty({
    name: 'pollutant_removal',
    type: IndicatorChangeDto,
    description: 'Annual pollutant removal Z, t/year',
  })
  pollutantRemoval: IndicatorChangeDto
}
