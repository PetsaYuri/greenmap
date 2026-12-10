import { ApiProperty } from '@nestjs/swagger'
import { IsEnum } from 'class-validator'
import { AirQualityPeriod } from '../../shared/enums/air-quality-period.js'

export class AirQualityCellsQueryDto {
  @ApiProperty({
    enum: AirQualityPeriod,
    enumName: 'AirQualityPeriod',
    description: 'The last day, month or year',
    example: AirQualityPeriod.DAY,
  })
  @IsEnum(AirQualityPeriod)
  period: AirQualityPeriod
}
