import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { AirQualityPeriod } from '../shared/enums/air-quality-period.js'
import { AIR_QUALITY_SOURCE } from './constants/air-quality-source.js'
import { AirQualityCellsDto } from './dto/air-quality-cells.dto.js'
import { AirStationsDto } from './dto/air-stations.dto.js'
import type { CellAirQualityRow } from './interfaces/cell-air-quality-row.interface.js'
import type { StationRow } from './interfaces/station-row.interface.js'
import type { WhoLevels } from './interfaces/who-levels.interface.js'

@Injectable()
export class AirQualityMapper {
  toCellsDto(
    period: AirQualityPeriod,
    rows: CellAirQualityRow[],
    whoLevels: WhoLevels | null,
  ): AirQualityCellsDto {
    return plainToInstance(AirQualityCellsDto, {
      source: AIR_QUALITY_SOURCE,
      period,
      cells: rows.map(({ id, stationsCount, pm25, pm10 }) => ({
        id,
        stationsCount,
        pm25: this.toValue(pm25, whoLevels?.pm25),
        pm10: this.toValue(pm10, whoLevels?.pm10),
      })),
    })
  }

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

  private toValue(value: number | null, whoLevel: number | undefined) {
    if (value === null) {
      return null
    }

    return { value, whoRatio: whoLevel ? value / whoLevel : null }
  }
}
