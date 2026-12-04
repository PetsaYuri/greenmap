import { ApiProperty } from '@nestjs/swagger'

export class CityDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: String, example: 'Ужгород' })
  name: string
}
