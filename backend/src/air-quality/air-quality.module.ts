import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { ModelParamsModule } from '../model-params/model-params.module.js'
import { AirMeasurementEntity } from './air-measurement.entity.js'
import { AirQualityController } from './air-quality.controller.js'
import { AirQualityMapper } from './air-quality.mapper.js'
import { AirQualityScheduler } from './air-quality.scheduler.js'
import { AirQualityService } from './air-quality.service.js'
import { AirStationEntity } from './air-station.entity.js'
import { LunAirClient } from './lun-air.client.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([AirStationEntity, AirMeasurementEntity]),
    CitiesModule,
    ModelParamsModule,
  ],
  controllers: [AirQualityController],
  providers: [
    AirQualityService,
    AirQualityMapper,
    AirQualityScheduler,
    LunAirClient,
  ],
})
export class AirQualityModule {}
