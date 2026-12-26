import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import type { MultiPolygon } from 'geojson'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { BuildingPropertiesDto } from './building-properties.dto.js'

export class BuildingFeatureDto {
  @ApiProperty({ enum: [GeoJsonType.FEATURE], example: GeoJsonType.FEATURE })
  type: GeoJsonType.FEATURE

  @ApiProperty({ type: Object, description: 'GeoJSON MultiPolygon' })
  geometry: MultiPolygon

  @Type(() => BuildingPropertiesDto)
  @ApiProperty({ type: BuildingPropertiesDto })
  properties: BuildingPropertiesDto
}
