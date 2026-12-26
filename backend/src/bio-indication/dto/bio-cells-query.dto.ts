import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { IsEnum } from 'class-validator'
import { BarkGroup } from '../../shared/enums/bark-group.js'

export class BioCellsQueryDto {
  @Expose({ name: 'bark_group', toClassOnly: true })
  @ApiProperty({
    name: 'bark_group',
    enum: BarkGroup,
    enumName: 'BarkGroup',
    description: 'Only trees with this bark type are compared',
  })
  @IsEnum(BarkGroup)
  barkGroup: BarkGroup
}
