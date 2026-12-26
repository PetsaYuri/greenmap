import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class ContextObjectImportDto {
  @ApiProperty({ type: Number })
  created: number

  @ApiProperty({ type: Number })
  updated: number

  @Expose({ name: 'outside_city', toPlainOnly: true })
  @ApiProperty({ name: 'outside_city', type: Number })
  outsideCity: number
}
