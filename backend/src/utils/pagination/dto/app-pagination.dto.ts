import { ApiProperty } from '@nestjs/swagger'

export class AppPaginationDto {
  @ApiProperty({ type: Number, example: 0 })
  page: number

  @ApiProperty({ type: Number, example: 10 })
  size: number

  @ApiProperty({ type: Number, example: 505 })
  total: number
}
