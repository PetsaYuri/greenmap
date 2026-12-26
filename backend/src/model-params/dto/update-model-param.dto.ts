import { ApiPropertyOptional } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator'
import { describeModelParamLimits } from '../../utils/functions/describe-model-param-limits.js'

export class UpdateModelParamDto {
  @ApiPropertyOptional({
    type: Number,
    minimum: 0,
    description: describeModelParamLimits(),
    example: 0.5,
  })
  @ValidateIf((dto: UpdateModelParamDto) => dto.value !== undefined)
  @IsNumber()
  @Min(0)
  value?: number

  @Expose({ name: 'min_value', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'min_value',
    type: Number,
    minimum: 0,
    nullable: true,
    description: describeModelParamLimits(),
    example: 0.3,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minValue?: number | null

  @Expose({ name: 'max_value', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'max_value',
    type: Number,
    minimum: 0,
    nullable: true,
    description: describeModelParamLimits(),
    example: 0.7,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxValue?: number | null

  @ApiPropertyOptional({
    type: String,
    maxLength: 255,
    nullable: true,
    example: 'Частка крони за замовчуванням: парк',
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string | null
}
