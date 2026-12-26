import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IndicatorPrecisionDto } from './indicator-precision.dto.js'

export class ScenarioPrecisionDto {
  @Expose({ name: 'greening_share', toPlainOnly: true })
  @Type(() => IndicatorPrecisionDto)
  @ApiProperty({ name: 'greening_share', type: IndicatorPrecisionDto })
  greeningShare: IndicatorPrecisionDto

  @Expose({ name: 'crown_cover', toPlainOnly: true })
  @Type(() => IndicatorPrecisionDto)
  @ApiProperty({ name: 'crown_cover', type: IndicatorPrecisionDto })
  crownCover: IndicatorPrecisionDto

  @Expose({ name: 'access_share', toPlainOnly: true })
  @Type(() => IndicatorPrecisionDto)
  @ApiProperty({ name: 'access_share', type: IndicatorPrecisionDto })
  accessShare: IndicatorPrecisionDto

  @Type(() => IndicatorPrecisionDto)
  @ApiProperty({ type: IndicatorPrecisionDto })
  cooling: IndicatorPrecisionDto

  @Expose({ name: 'co2_absorption', toPlainOnly: true })
  @Type(() => IndicatorPrecisionDto)
  @ApiProperty({ name: 'co2_absorption', type: IndicatorPrecisionDto })
  co2Absorption: IndicatorPrecisionDto

  @Expose({ name: 'pollutant_removal', toPlainOnly: true })
  @Type(() => IndicatorPrecisionDto)
  @ApiProperty({ name: 'pollutant_removal', type: IndicatorPrecisionDto })
  pollutantRemoval: IndicatorPrecisionDto
}
