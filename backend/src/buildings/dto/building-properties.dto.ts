import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { OsmType } from '../../utils/osm/enums/osm-type.enum.js'

export class BuildingPropertiesDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @Expose({ name: 'osm_type', toPlainOnly: true })
  @ApiProperty({
    name: 'osm_type',
    enum: OsmType,
    enumName: 'OsmType',
    description: Object.values(OsmType).join(', '),
    nullable: true,
    example: OsmType.WAY,
  })
  osmType: OsmType | null

  @Expose({ name: 'osm_id', toPlainOnly: true })
  @ApiProperty({
    name: 'osm_id',
    type: Number,
    nullable: true,
    example: 13527662,
  })
  osmId: number | null

  @Expose({ name: 'area_square_meters', toPlainOnly: true })
  @ApiProperty({ name: 'area_square_meters', type: Number, example: 120 })
  areaSquareMeters: number
}
