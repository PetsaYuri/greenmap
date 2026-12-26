import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class CurrentBaselineDto {
  @ApiProperty({ type: Number, example: 3 })
  id: number

  @Expose({ name: 'created_at', toPlainOnly: true })
  @ApiProperty({ name: 'created_at', type: String, format: 'date-time' })
  createdAt: Date
}
