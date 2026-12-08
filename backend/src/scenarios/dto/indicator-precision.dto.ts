import { ApiProperty } from '@nestjs/swagger'
import { PrecisionLevel } from '../../shared/enums/precision-level.js'

export class IndicatorPrecisionDto {
  @ApiProperty({
    type: Number,
    description: 'Relative uncertainty δY',
    example: 0.74,
  })
  uncertainty: number

  @ApiProperty({
    type: Number,
    description: 'Forecast precision P_Y, %',
    example: 26,
  })
  precision: number

  @ApiProperty({
    enum: PrecisionLevel,
    enumName: 'PrecisionLevel',
    description: Object.values(PrecisionLevel).join(', '),
    example: PrecisionLevel.LOW,
  })
  level: PrecisionLevel
}
