import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import type { MultiPolygon } from 'geojson'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { ContextObjectPropertiesDto } from './context-object-properties.dto.js'

export class ContextObjectFeatureDto {
  @ApiProperty({ enum: [GeoJsonType.FEATURE], example: GeoJsonType.FEATURE })
  type: GeoJsonType.FEATURE

  @ApiProperty({ type: Object, description: 'GeoJSON MultiPolygon' })
  geometry: MultiPolygon

  @Type(() => ContextObjectPropertiesDto)
  @ApiProperty({ type: ContextObjectPropertiesDto })
  properties: ContextObjectPropertiesDto
}
