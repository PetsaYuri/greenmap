import { ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Transform } from 'class-transformer'
import { IsBoolean, IsOptional } from 'class-validator'
import { toBoolean } from '../../functions/to-boolean.js'
import { AppPaginationQueryDto } from './app-pagination-query.dto.js'

export class LoadAllQueryDto extends AppPaginationQueryDto {
  @Expose({ name: 'load_all', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'load_all',
    type: Boolean,
    default: false,
    description:
      'Return all objects in one response, page and size are ignored',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => toBoolean(value))
  @IsBoolean()
  loadAll?: boolean
}
