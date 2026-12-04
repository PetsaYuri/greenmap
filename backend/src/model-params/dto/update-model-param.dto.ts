import { ApiPropertyOptional } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import {
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator'

export class UpdateModelParamDto {
  @ApiPropertyOptional({
    type: Number,
    minimum: 0,
    maximum: Number.MAX_SAFE_INTEGER,
  })
  @ValidateIf((dto: UpdateModelParamDto) => dto.value !== undefined)
  @IsNumber()
  @Min(0)
  @Max(Number.MAX_SAFE_INTEGER)
  value?: number

  @Expose({ name: 'min_value', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'min_value',
    type: Number,
    minimum: 0,
    maximum: Number.MAX_SAFE_INTEGER,
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(Number.MAX_SAFE_INTEGER)
  minValue?: number | null

  @Expose({ name: 'max_value', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'max_value',
    type: Number,
    minimum: 0,
    maximum: Number.MAX_SAFE_INTEGER,
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(Number.MAX_SAFE_INTEGER)
  maxValue?: number | null

  @ApiPropertyOptional({ type: String, maxLength: 255, nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string | null
}
