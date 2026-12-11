import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { BarkGroup } from '../../shared/enums/bark-group.js'
import { BioCellDto } from './bio-cell.dto.js'

export class BioCellsDto {
  @Expose({ name: 'bark_group', toPlainOnly: true })
  @ApiProperty({ name: 'bark_group', enum: BarkGroup, enumName: 'BarkGroup' })
  barkGroup: BarkGroup

  @Expose({ name: 'min_trees', toPlainOnly: true })
  @ApiProperty({ name: 'min_trees', type: Number, example: 5 })
  minTrees: number

  @ApiProperty({
    type: BioCellDto,
    isArray: true,
    description: 'Only cells with surveyed trees',
  })
  @Type(() => BioCellDto)
  cells: BioCellDto[]
}
