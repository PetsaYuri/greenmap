import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import {
  IsEnum,
  IsNumber,
  IsOptional,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'
import { AgeCategory } from '../../shared/enums/age-category.js'
import { GreenType } from '../../shared/enums/green-type.js'
import { GeoJsonPolygonDto } from '../../utils/geojson/dto/geojson-polygon.dto.js'

export class ScenarioPlantingDto {
  @ApiProperty({ type: GeoJsonPolygonDto })
  @ValidateNested()
  @Type(() => GeoJsonPolygonDto)
  geometry: GeoJsonPolygonDto

  @ApiProperty({
    enum: GreenType,
    enumName: 'GreenType',
    description: Object.values(GreenType).join(', '),
    example: GreenType.PARK,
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
      'Share of the area under tree crowns; the default for the type when omitted',
    example: 0.5,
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
    example: AgeCategory.YOUNG,
  })
  @IsEnum(AgeCategory)
  age: AgeCategory
}
