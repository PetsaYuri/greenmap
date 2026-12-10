import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class BaselineVersionDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @Expose({ name: 'city_id', toPlainOnly: true })
  @ApiProperty({ name: 'city_id', type: Number, example: 1 })
  cityId: number

  @Expose({ name: 'created_at', toPlainOnly: true })
  @ApiProperty({ name: 'created_at', type: String, format: 'date-time' })
  createdAt: Date

  @Expose({ name: 'is_current', toPlainOnly: true })
  @ApiProperty({ name: 'is_current', type: Boolean, example: true })
  isCurrent: boolean

  @ApiProperty({
    type: Number,
    description: 'Cells with computed indicators',
    example: 63,
  })
  cells: number

  @ApiProperty({
    type: Number,
    description: 'Buildings assigned to cells',
    example: 15900,
  })
  buildings: number

  @Expose({ name: 'recalculated_cells', toPlainOnly: true })
  @ApiProperty({
    name: 'recalculated_cells',
    type: Number,
    description: 'Cells computed anew; the others are copied',
    example: 12,
  })
  recalculatedCells: number

  @Expose({ name: 'duration_ms', toPlainOnly: true })
  @ApiProperty({
    name: 'duration_ms',
    type: Number,
    description: 'Time taken by the recalculation',
    example: 2400,
  })
  durationMs: number
}
