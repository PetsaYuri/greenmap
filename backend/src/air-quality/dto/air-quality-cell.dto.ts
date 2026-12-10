import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { AirQualityValueDto } from './air-quality-value.dto.js'

export class AirQualityCellDto {
  @ApiProperty({ type: Number, description: 'Cell id', example: 12 })
  id: number

  @Expose({ name: 'stations_count', toPlainOnly: true })
  @ApiProperty({
    name: 'stations_count',
    type: Number,
    description: 'Stations within the radius with data for the period',
    example: 2,
  })
  stationsCount: number

  @ApiProperty({
    type: AirQualityValueDto,
    nullable: true,
    description: 'PM2.5; null when there is no data',
  })
  @Type(() => AirQualityValueDto)
  pm25: AirQualityValueDto | null

  @ApiProperty({
    type: AirQualityValueDto,
    nullable: true,
    description: 'PM10; null when there is no data',
  })
  @Type(() => AirQualityValueDto)
  pm10: AirQualityValueDto | null
}
