import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { BarkGroup } from '../../shared/enums/bark-group.js'

export class TreeSpeciesDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @Expose({ name: 'name_uk', toPlainOnly: true })
  @ApiProperty({ name: 'name_uk', type: String, example: 'Липа серцелиста' })
  nameUk: string

  @Expose({ name: 'name_latin', toPlainOnly: true })
  @ApiProperty({ name: 'name_latin', type: String, example: 'Tilia cordata' })
  nameLatin: string

  @Expose({ name: 'bark_group', toPlainOnly: true })
  @ApiProperty({ name: 'bark_group', enum: BarkGroup, enumName: 'BarkGroup' })
  barkGroup: BarkGroup
}
