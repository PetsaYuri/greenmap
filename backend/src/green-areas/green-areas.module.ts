import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { OsmModule } from '../utils/osm/osm.module.js'
import { GreenAreaEntity } from './green-area.entity.js'
import { GreenAreasController } from './green-areas.controller.js'
import { GreenAreasMapper } from './green-areas.mapper.js'
import { GreenAreasService } from './green-areas.service.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([GreenAreaEntity]),
    CitiesModule,
    OsmModule,
  ],
  controllers: [GreenAreasController],
  providers: [GreenAreasService, GreenAreasMapper],
  exports: [GreenAreasService],
})
export class GreenAreasModule {}
