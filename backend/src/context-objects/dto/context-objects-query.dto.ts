import { ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsEnum, IsInt, IsOptional, IsPositive } from 'class-validator'
import { ContextCategory } from '../../shared/enums/context-category.js'
import { AppPaginationQueryDto } from '../../utils/pagination/dto/app-pagination-query.dto.js'

export class ContextObjectsQueryDto extends AppPaginationQueryDto {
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

  @ApiPropertyOptional({
    enum: ContextCategory,
    enumName: 'ContextCategory',
    description: Object.values(ContextCategory).join(', '),
  })
  @IsOptional()
  @IsEnum(ContextCategory)
  category?: ContextCategory
}
