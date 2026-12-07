import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { ContextCategory } from '../../shared/enums/context-category.js'
import { OsmType } from '../../utils/osm/enums/osm-type.enum.js'

export class ContextObjectPropertiesDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({
    enum: ContextCategory,
    enumName: 'ContextCategory',
    description: Object.values(ContextCategory).join(', '),
    example: ContextCategory.ROAD,
  })
  category: ContextCategory

  @ApiProperty({
    type: String,
    description: 'OSM tag value, for example residential, footway, parking',
    example: 'residential',
  })
  kind: string

  @Expose({ name: 'osm_type', toPlainOnly: true })
  @ApiProperty({
    name: 'osm_type',
    enum: OsmType,
    enumName: 'OsmType',
    description: Object.values(OsmType).join(', '),
    example: OsmType.WAY,
  })
  osmType: OsmType

  @Expose({ name: 'osm_id', toPlainOnly: true })
  @ApiProperty({ name: 'osm_id', type: Number, example: 26019473 })
  osmId: number

  @Expose({ name: 'area_square_meters', toPlainOnly: true })
  @ApiProperty({ name: 'area_square_meters', type: Number, example: 840 })
  areaSquareMeters: number
}
