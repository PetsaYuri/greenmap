import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class AirQualityValueDto {
  @ApiProperty({
    type: Number,
    description: 'Concentration, µg/m³',
    example: 7.9,
  })
  value: number

  @Expose({ name: 'who_ratio', toPlainOnly: true })
  @ApiProperty({
    name: 'who_ratio',
    type: Number,
    nullable: true,
    description:
      'The value divided by the WHO recommended level; null for a month',
    example: 0.53,
  })
  whoRatio: number | null
}
