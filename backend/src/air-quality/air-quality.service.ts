import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CitiesService } from '../cities/cities.service.js'
import { ModelParamsService } from '../model-params/model-params.service.js'
import type { AirQualityPeriod } from '../shared/enums/air-quality-period.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { AirMeasurementEntity } from './air-measurement.entity.js'
import { AirQualityMapper } from './air-quality.mapper.js'
import { AirStationEntity } from './air-station.entity.js'
import { PERIOD_DAYS } from './constants/period-days.js'
import { WHO_LEVEL_ENV_KEYS } from './constants/who-level-env-keys.js'
import { AirQualityCellsDto } from './dto/air-quality-cells.dto.js'
import { AirStationsDto } from './dto/air-stations.dto.js'
import type { CellAirQualityRow } from './interfaces/cell-air-quality-row.interface.js'
import type { StationReading } from './interfaces/station-reading.interface.js'
import type { StationRow } from './interfaces/station-row.interface.js'
import type { WhoLevels } from './interfaces/who-levels.interface.js'
import { LunAirClient } from './lun-air.client.js'
import { FIND_CELL_AIR_QUALITY_QUERY } from './queries/find-cell-air-quality.query.js'
import { FIND_STATIONS_WITH_LATEST_MEASUREMENT_QUERY } from './queries/find-stations-with-latest-measurement.query.js'

@Injectable()
export class AirQualityService {
  private readonly logger = new Logger(AirQualityService.name)

  constructor(
    @InjectRepository(AirStationEntity)
    private readonly airStationRepository: Repository<AirStationEntity>,
    @InjectRepository(AirMeasurementEntity)
    private readonly airMeasurementRepository: Repository<AirMeasurementEntity>,
    private readonly citiesService: CitiesService,
    private readonly lunAirClient: LunAirClient,
    private readonly airQualityMapper: AirQualityMapper,
    private readonly modelParamsService: ModelParamsService,
    private readonly configService: ConfigService,
  ) {}

  async findCells(period: AirQualityPeriod): Promise<AirQualityCellsDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const modelParams = await this.modelParamsService.findAllValues()

    const rows: CellAirQualityRow[] = await this.airStationRepository.query(
      FIND_CELL_AIR_QUALITY_QUERY,
      [
        cityId,
        PERIOD_DAYS[period],
        modelParams[MODEL_PARAM_KEYS.STATION_RADIUS],
        modelParams[MODEL_PARAM_KEYS.IDW_MIN_DISTANCE],
        modelParams[MODEL_PARAM_KEYS.IDW_POWER],
      ],
    )

    return this.airQualityMapper.toCellsDto(
      period,
      rows,
      this.getWhoLevels(period),
    )
  }

  async findStations(): Promise<AirStationsDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const rows: StationRow[] = await this.airStationRepository.query(
      FIND_STATIONS_WITH_LATEST_MEASUREMENT_QUERY,
      [cityId],
    )

    return this.airQualityMapper.toStationsDto(rows)
  }

  async collectMeasurements(): Promise<void> {
    const cityId = await this.citiesService.getImportedCityId()
    const readings = await this.lunAirClient.fetchStationReadings()

    for (const reading of readings) {
      const stationId = await this.saveStation(cityId, reading)

      await this.saveMeasurement(stationId, reading)
    }

    this.logger.log(`Collected the readings of ${readings.length} stations`)
  }

  private getWhoLevels(period: AirQualityPeriod): WhoLevels | null {
    const envKeys = WHO_LEVEL_ENV_KEYS[period]

    if (!envKeys) {
      return null
    }

    return {
      pm25: this.configService.get<number>(envKeys.pm25)!,
      pm10: this.configService.get<number>(envKeys.pm10)!,
    }
  }

  private async saveStation(
    cityId: number,
    { sourceId, name, longitude, latitude }: StationReading,
  ): Promise<number> {
    await this.airStationRepository.upsert(
      {
        cityId,
        sourceId,
        name,
        location: { type: 'Point', coordinates: [longitude, latitude] },
      },
      ['sourceId'],
    )

    const station = await this.airStationRepository.findOneByOrFail({
      sourceId,
    })

    return station.id
  }

  private async saveMeasurement(
    stationId: number,
    { measuredAt, pm1, pm25, pm10 }: StationReading,
  ): Promise<void> {
    if (pm1 === null && pm25 === null && pm10 === null) {
      return
    }

    await this.airMeasurementRepository
      .createQueryBuilder()
      .insert()
      .values({ stationId, measuredAt, pm1, pm25, pm10 })
      .orIgnore()
      .execute()
  }
}
