import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { OsmModule } from '../utils/osm/osm.module.js'
import { CitiesController } from './cities.controller.js'
import { CitiesMapper } from './cities.mapper.js'
import { CitiesService } from './cities.service.js'
import { CityEntity } from './city.entity.js'

@Module({
  imports: [TypeOrmModule.forFeature([CityEntity]), OsmModule],
  controllers: [CitiesController],
  providers: [CitiesService, CitiesMapper],
  exports: [CitiesService],
})
export class CitiesModule {}
