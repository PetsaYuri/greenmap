import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { AirQualityPeriod } from '../../shared/enums/air-quality-period.js'
import { AirQualityCellDto } from './air-quality-cell.dto.js'

export class AirQualityCellsDto {
  @ApiProperty({ type: String, description: 'Where the data comes from' })
  source: string

  @ApiProperty({ enum: AirQualityPeriod, enumName: 'AirQualityPeriod' })
  period: AirQualityPeriod

  @ApiProperty({ type: AirQualityCellDto, isArray: true })
  @Type(() => AirQualityCellDto)
  cells: AirQualityCellDto[]
}
