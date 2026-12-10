import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { AirStationDto } from './air-station.dto.js'

export class AirStationsDto {
  @ApiProperty({ type: String, description: 'Where the data comes from' })
  source: string

  @ApiProperty({ type: AirStationDto, isArray: true })
  @Type(() => AirStationDto)
  stations: AirStationDto[]
}
