import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { CellFeatureDto } from './cell-feature.dto.js'

export class CellCollectionDto {
  @ApiProperty({
    enum: [GeoJsonType.FEATURE_COLLECTION],
    example: GeoJsonType.FEATURE_COLLECTION,
  })
  type: GeoJsonType.FEATURE_COLLECTION

  @Type(() => CellFeatureDto)
  @ApiProperty({ type: [CellFeatureDto] })
  features: CellFeatureDto[]
}
