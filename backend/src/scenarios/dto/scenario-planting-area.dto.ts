import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class ScenarioPlantingAreaDto {
  @Expose({ name: 'plantable_area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'plantable_area_square_meters',
    type: Number,
    description:
      'Plantable area of the planting: inside the city and outside buildings, roads, railways, water and parking',
    example: 13845,
  })
  plantableAreaSquareMeters: number
}
