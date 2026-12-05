import { ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, Max, Min } from 'class-validator'

export class AppPaginationQueryDto {
  @ApiPropertyOptional({
    type: Number,
    minimum: 0,
    maximum: 1000,
    default: 0,
    description: 'Page number, starting at 0',
  })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(1000)
  page: number = 0

  @ApiPropertyOptional({
    type: Number,
    minimum: 1,
    maximum: 550,
    default: 10,
    description: 'Number of items on a page',
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(550)
  size: number = 10
}
