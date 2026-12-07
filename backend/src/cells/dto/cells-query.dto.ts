import { ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsInt, IsOptional, IsPositive } from 'class-validator'
import { AppPaginationQueryDto } from '../../utils/pagination/dto/app-pagination-query.dto.js'

export class CellsQueryDto extends AppPaginationQueryDto {
  @Expose({ name: 'city_id', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'city_id',
    type: Number,
    description: 'City id',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  cityId?: number
}
