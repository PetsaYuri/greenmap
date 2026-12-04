import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import type { MultiPolygon } from 'geojson'
import { GeoJsonType } from '../../utils/geojson/enums/geojson-type.enum.js'
import { CityDto } from './city.dto.js'

export class CityFeatureDto {
  @ApiProperty({ enum: [GeoJsonType.FEATURE], example: GeoJsonType.FEATURE })
  type: GeoJsonType.FEATURE

  @ApiProperty({ type: Object, description: 'GeoJSON MultiPolygon' })
  geometry: MultiPolygon

  @Type(() => CityDto)
  @ApiProperty({ type: CityDto })
  properties: CityDto
}
