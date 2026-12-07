import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { ContextObjectFeatureDto } from './context-object-feature.dto.js'

export class ContextObjectCollectionDto {
  @ApiProperty({
    enum: [GeoJsonType.FEATURE_COLLECTION],
    example: GeoJsonType.FEATURE_COLLECTION,
  })
  type: GeoJsonType.FEATURE_COLLECTION

  @Type(() => ContextObjectFeatureDto)
  @ApiProperty({ type: [ContextObjectFeatureDto] })
  features: ContextObjectFeatureDto[]
}
