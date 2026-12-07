import { ApiProperty } from '@nestjs/swagger'

export class CellGenerationDto {
  @ApiProperty({ type: Number })
  created: number

  @ApiProperty({ type: Number })
  updated: number

  @ApiProperty({ type: Number })
  removed: number
}
