import { ApiProperty } from '@nestjs/swagger'
import type { City } from '../../shared/interfaces/city.interface.js'

export class CityDto implements City {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: String, example: 'Ужгород' })
  name: string
}
