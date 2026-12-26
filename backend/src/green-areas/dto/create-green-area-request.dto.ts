import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Transform, Type } from 'class-transformer'
import {
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'
import { AgeCategory } from '../../shared/enums/age-category.js'
import { GreenType } from '../../shared/enums/green-type.js'
import { GeoJsonPolygonDto } from '../../utils/geojson/dto/geojson-polygon.dto.js'

export class CreateGreenAreaRequestDto {
  @ApiProperty({ type: GeoJsonPolygonDto })
  @IsDefined()
  @ValidateNested()
  @Type(() => GeoJsonPolygonDto)
  geometry: GeoJsonPolygonDto

  @ApiProperty({ type: String, example: 'Square near the station' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  name: string

  @ApiProperty({
    enum: GreenType,
    enumName: 'GreenType',
    description: Object.values(GreenType).join(', '),
    example: GreenType.SQUARE,
  })
  @IsEnum(GreenType)
  type: GreenType

  @Expose({ name: 'crown_share', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'crown_share',
    type: Number,
    minimum: 0,
    maximum: 1,
    nullable: true,
    description:
      'Share of the area under tree crowns; the default for the type when null',
    example: 0.4,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  crownShare?: number | null

  @ApiProperty({
    enum: AgeCategory,
    enumName: 'AgeCategory',
    description: Object.values(AgeCategory).join(', '),
    example: AgeCategory.MATURE,
  })
  @IsEnum(AgeCategory)
  age: AgeCategory
}
