import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IndicatorChangeDto } from './indicator-change.dto.js'

export class ScenarioCellResultDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @Expose({ name: 'inspire_code', toPlainOnly: true })
  @ApiProperty({ name: 'inspire_code', type: String, example: '1kmN2909E5222' })
  inspireCode: string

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
