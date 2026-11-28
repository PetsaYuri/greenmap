import { ApiProperty } from '@nestjs/swagger'

export class ReadModelParamDto {
  @ApiProperty({ type: String, example: 'crown_share.park' })
  key: string

  @ApiProperty({ type: Number, example: 0.5 })
  value: number

  @ApiProperty({ type: String, nullable: true })
  description: string | null
}
