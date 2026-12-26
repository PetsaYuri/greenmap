import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { OsmModule } from '../utils/osm/osm.module.js'
import { BuildingEntity } from './building.entity.js'
import { BuildingsController } from './buildings.controller.js'
import { BuildingsMapper } from './buildings.mapper.js'
import { BuildingsService } from './buildings.service.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([BuildingEntity]),
    CitiesModule,
    OsmModule,
  ],
  controllers: [BuildingsController],
  providers: [BuildingsService, BuildingsMapper],
  exports: [BuildingsService],
})
export class BuildingsModule {}
