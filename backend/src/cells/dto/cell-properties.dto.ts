import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class CellPropertiesDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @Expose({ name: 'inspire_code', toPlainOnly: true })
  @ApiProperty({
    name: 'inspire_code',
    type: String,
    description: 'INSPIRE grid cell code',
    example: '1kmN2845E5234',
  })
  inspireCode: string

  @Expose({ name: 'area_square_meters', toPlainOnly: true })
  @ApiProperty({
    name: 'area_square_meters',
    type: Number,
    description: 'Cell area inside the city',
    example: 1000000,
  })
  areaSquareMeters: number
}
