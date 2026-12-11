import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { BioValueDto } from './bio-value.dto.js'

export class BioCellDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({
    type: BioValueDto,
    nullable: true,
    description: 'Lichen diversity value; null when no trees were surveyed',
  })
  @Type(() => BioValueDto)
  lichens: BioValueDto | null

  @ApiProperty({
    type: BioValueDto,
    nullable: true,
    description: 'Moss cover in percent; null when no trees were surveyed',
  })
  @Type(() => BioValueDto)
  mosses: BioValueDto | null
}
