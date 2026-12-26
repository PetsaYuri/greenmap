import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { AirMeasurementDto } from './air-measurement.dto.js'

export class AirStationDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: String, example: '316' })
  name: string

  @ApiProperty({ type: Number, example: 22.2963 })
  longitude: number

  @ApiProperty({ type: Number, example: 48.6148 })
  latitude: number

  @Expose({ name: 'latest_measurement', toPlainOnly: true })
  @ApiProperty({
    name: 'latest_measurement',
    type: AirMeasurementDto,
    nullable: true,
  })
  @Type(() => AirMeasurementDto)
  latestMeasurement: AirMeasurementDto | null
}
