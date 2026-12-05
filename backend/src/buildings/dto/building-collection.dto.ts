import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { BuildingFeatureDto } from './building-feature.dto.js'

export class BuildingCollectionDto {
  @ApiProperty({
    enum: [GeoJsonType.FEATURE_COLLECTION],
    example: GeoJsonType.FEATURE_COLLECTION,
  })
  type: GeoJsonType.FEATURE_COLLECTION

  @Type(() => BuildingFeatureDto)
  @ApiProperty({ type: [BuildingFeatureDto] })
  features: BuildingFeatureDto[]
}
