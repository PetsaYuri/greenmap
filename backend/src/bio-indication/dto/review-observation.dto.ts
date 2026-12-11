import { ApiProperty } from '@nestjs/swagger'
import { ObservationDto } from './observation.dto.js'

export class ReviewObservationDto extends ObservationDto {
  @ApiProperty({
    type: String,
    isArray: true,
    description: 'JPEG photos of the tree as data URLs',
  })
  photos: string[]
}
