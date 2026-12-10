import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { AIR_QUALITY_SOURCE } from './constants/air-quality-source.js'
import { AirStationsDto } from './dto/air-stations.dto.js'
import type { StationRow } from './interfaces/station-row.interface.js'

@Injectable()
export class AirQualityMapper {
  toStationsDto(rows: StationRow[]): AirStationsDto {
    return plainToInstance(AirStationsDto, {
      source: AIR_QUALITY_SOURCE,
      stations: rows.map(
        ({ id, name, longitude, latitude, measuredAt, pm1, pm25, pm10 }) => ({
          id,
          name,
          longitude,
          latitude,
          latestMeasurement: measuredAt
            ? { measuredAt, pm1, pm25, pm10 }
            : null,
        }),
      ),
    })
  }
}
