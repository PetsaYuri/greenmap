import { ApiProperty } from '@nestjs/swagger'
import { IsIn } from 'class-validator'
import { IsPolygonCoordinates } from '../../validators/is-polygon-coordinates.decorator.js'
import { GeoJsonType } from '../enums/geojson-type.enum.js'

export class GeoJsonPolygonDto {
  @ApiProperty({ enum: [GeoJsonType.POLYGON], example: GeoJsonType.POLYGON })
  @IsIn([GeoJsonType.POLYGON])
  type: GeoJsonType.POLYGON

  @ApiProperty({
    type: 'array',
    items: {
      type: 'array',
      items: { type: 'array', items: { type: 'number' } },
    },
    description: 'Closed rings of [longitude, latitude] positions, EPSG:4326',
    example: [
      [
        [22.29, 48.62],
        [22.292, 48.62],
        [22.292, 48.621],
        [22.29, 48.621],
        [22.29, 48.62],
      ],
    ],
  })
  @IsPolygonCoordinates()
  coordinates: number[][][]
}
