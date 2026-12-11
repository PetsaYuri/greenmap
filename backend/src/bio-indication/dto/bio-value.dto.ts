import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class BioValueDto {
  @ApiProperty({
    type: Number,
    nullable: true,
    description: 'Median of the trees; null when there are too few trees',
    example: 14,
  })
  value: number | null

  @Expose({ name: 'tree_count', toPlainOnly: true })
  @ApiProperty({ name: 'tree_count', type: Number, example: 6 })
  treeCount: number
}
