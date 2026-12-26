import { ApiProperty } from '@nestjs/swagger'

export class BuildingImportDto {
  @ApiProperty({ type: Number })
  created: number

  @ApiProperty({ type: Number })
  updated: number

  @ApiProperty({ type: Number })
  outsideCity: number
}
