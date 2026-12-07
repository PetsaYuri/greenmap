import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import type { MultiPolygon } from 'geojson'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { CellPropertiesDto } from './cell-properties.dto.js'

export class CellFeatureDto {
  @ApiProperty({ enum: [GeoJsonType.FEATURE], example: GeoJsonType.FEATURE })
  type: GeoJsonType.FEATURE

  @ApiProperty({ type: Object, description: 'GeoJSON MultiPolygon' })
  geometry: MultiPolygon

  @Type(() => CellPropertiesDto)
  @ApiProperty({ type: CellPropertiesDto })
  properties: CellPropertiesDto
}
