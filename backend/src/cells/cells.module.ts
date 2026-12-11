import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { ModelParamsModule } from '../model-params/model-params.module.js'
import { CellIndicatorEntity } from './cell-indicator.entity.js'
import { CellEntity } from './cell.entity.js'
import { CellsController } from './cells.controller.js'
import { CellsMapper } from './cells.mapper.js'
import { CellsService } from './cells.service.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([CellEntity, CellIndicatorEntity]),
    CitiesModule,
    ModelParamsModule,
  ],
  controllers: [CellsController],
  providers: [CellsService, CellsMapper],
  exports: [CellsService],
})
export class CellsModule {}
