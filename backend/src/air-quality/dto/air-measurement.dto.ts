import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class AirMeasurementDto {
  @Expose({ name: 'measured_at', toPlainOnly: true })
  @ApiProperty({ name: 'measured_at', type: String, format: 'date-time' })
  measuredAt: Date

  @ApiProperty({
    type: Number,
    nullable: true,
    description: 'PM1, µg/m³',
    example: 3.7,
  })
  pm1: number | null

  @ApiProperty({
    type: Number,
    nullable: true,
    description: 'PM2.5, µg/m³',
    example: 5,
  })
  pm25: number | null

  @ApiProperty({
    type: Number,
    nullable: true,
    description: 'PM10, µg/m³',
    example: 7.3,
  })
  pm10: number | null
}
