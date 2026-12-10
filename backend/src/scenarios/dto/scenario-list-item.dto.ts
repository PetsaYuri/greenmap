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

  @Expose({ name: 'is_published', toPlainOnly: true })
  @ApiProperty({ name: 'is_published', type: Boolean, example: false })
  isPublished: boolean

  @Expose({ name: 'public_code', toPlainOnly: true })
  @ApiProperty({
    name: 'public_code',
    type: String,
    format: 'uuid',
    description:
      'Code of the link to the scenario, which works while published',
  })
  publicCode: string

  @Expose({ name: 'created_at', toPlainOnly: true })
  @ApiProperty({ name: 'created_at', type: String, format: 'date-time' })
  createdAt: Date

  @Expose({ name: 'updated_at', toPlainOnly: true })
  @ApiProperty({ name: 'updated_at', type: String, format: 'date-time' })
  updatedAt: Date
}
