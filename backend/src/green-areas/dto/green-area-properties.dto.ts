import { ApiProperty } from '@nestjs/swagger'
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

  @ApiProperty({ type: Number, nullable: true, example: null })
  crownShare: number | null

  @ApiProperty({
    enum: AgeCategory,
    enumName: 'AgeCategory',
    description: Object.values(AgeCategory).join(', '),
    example: AgeCategory.MATURE,
  })
  age: AgeCategory

  @ApiProperty({ type: Number, example: 12500 })
  areaSquareMeters: number
}
