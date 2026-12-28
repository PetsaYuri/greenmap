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
import { LoadAllQueryDto } from '../../utils/pagination/dto/load-all-query.dto.js'

export class BuildingsQueryDto extends LoadAllQueryDto {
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
      'minLon, minLat, maxLon, maxLat, for example: 22.29, 48.61, 22.31, 48.63',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => toNumberArray(value))
  @IsArray()
  @ArrayMinSize(4)
  @ArrayMaxSize(4)
  @IsNumber({}, { each: true })
  bbox?: number[]
}
