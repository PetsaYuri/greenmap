import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { OsmModule } from '../utils/osm/osm.module.js'
import { ContextObjectEntity } from './context-object.entity.js'
import { ContextObjectsController } from './context-objects.controller.js'
import { ContextObjectsMapper } from './context-objects.mapper.js'
import { ContextObjectsService } from './context-objects.service.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([ContextObjectEntity]),
    CitiesModule,
    OsmModule,
  ],
  controllers: [ContextObjectsController],
  providers: [ContextObjectsService, ContextObjectsMapper],
  exports: [ContextObjectsService],
})
export class ContextObjectsModule {}
