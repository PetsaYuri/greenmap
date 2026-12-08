import { ApiProperty } from '@nestjs/swagger'

export class IndicatorChangeDto {
  @ApiProperty({ type: Number, nullable: true, example: 12.5 })
  current: number | null

  @ApiProperty({ type: Number, nullable: true, example: 15.2 })
  forecast: number | null

  @ApiProperty({ type: Number, nullable: true, example: 2.7 })
  delta: number | null

  @ApiProperty({
    type: Number,
    nullable: true,
    description: 'Error margin of the delta, δY·|ΔY|',
    example: 1.1,
  })
  error: number | null
}
