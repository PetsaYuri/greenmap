import { ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Transform, Type } from 'class-transformer'
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
} from 'class-validator'
import { toNumberArray } from '../../utils/functions/to-number-array.js'
import { AppPaginationQueryDto } from '../../utils/pagination/dto/app-pagination-query.dto.js'

export class GreenAreasQueryDto extends AppPaginationQueryDto {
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
    type: String,
    description:
      'minLon, minLat, maxLon, maxLat, for example: 22.27, 48.60, 22.32, 48.64',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => toNumberArray(value))
  @IsArray()
  @ArrayMinSize(4)
  @ArrayMaxSize(4)
  @IsNumber({}, { each: true })
  bbox?: number[]
}
