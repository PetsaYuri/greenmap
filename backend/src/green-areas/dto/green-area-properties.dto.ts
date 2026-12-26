import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { AgeCategory } from '../../shared/enums/age-category.js'
import { GreenType } from '../../shared/enums/green-type.js'

export class GreenAreaPropertiesDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: String, example: 'Боздоський парк' })
  name: string

  @ApiProperty({
    enum: GreenType,
    enumName: 'GreenType',
    description: Object.values(GreenType).join(', '),
    example: GreenType.PARK,
  })
  type: GreenType

  @Expose({ name: 'crown_share', toPlainOnly: true })
  @ApiProperty({
    name: 'crown_share',
    type: Number,
    nullable: true,
    example: null,
  })
  crownShare: number | null

  @ApiProperty({
    enum: AgeCategory,
    enumName: 'AgeCategory',
    description: Object.values(AgeCategory).join(', '),
    example: AgeCategory.MATURE,
  })
  age: AgeCategory

  @Expose({ name: 'area_square_meters', toPlainOnly: true })
  @ApiProperty({ name: 'area_square_meters', type: Number, example: 12500 })
  areaSquareMeters: number
}
