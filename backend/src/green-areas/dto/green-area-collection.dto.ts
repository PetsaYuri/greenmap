import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { GreenAreaFeatureDto } from './green-area-feature.dto.js'

export class GreenAreaCollectionDto {
  @ApiProperty({
    enum: [GeoJsonType.FEATURE_COLLECTION],
    example: GeoJsonType.FEATURE_COLLECTION,
  })
  type: GeoJsonType.FEATURE_COLLECTION

  @Type(() => GreenAreaFeatureDto)
  @ApiProperty({ type: [GreenAreaFeatureDto] })
  features: GreenAreaFeatureDto[]
}
