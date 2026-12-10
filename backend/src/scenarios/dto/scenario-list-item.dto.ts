import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class ScenarioListItemDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: String, example: 'Park near the embankment' })
  name: string

  @Expose({ name: 'baseline_version_id', toPlainOnly: true })
  @ApiProperty({ name: 'baseline_version_id', type: Number, example: 3 })
  baselineVersionId: number

  @Expose({ name: 'created_at', toPlainOnly: true })
  @ApiProperty({ name: 'created_at', type: String, format: 'date-time' })
  createdAt: Date

  @Expose({ name: 'updated_at', toPlainOnly: true })
  @ApiProperty({ name: 'updated_at', type: String, format: 'date-time' })
  updatedAt: Date
}
