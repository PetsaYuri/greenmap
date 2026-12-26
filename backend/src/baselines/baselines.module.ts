import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CitiesModule } from '../cities/cities.module.js'
import { ModelParamsModule } from '../model-params/model-params.module.js'
import { BaselineVersionEntity } from './baseline-version.entity.js'
import { BaselinesController } from './baselines.controller.js'
import { BaselinesMapper } from './baselines.mapper.js'
import { BaselinesService } from './baselines.service.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([BaselineVersionEntity]),
    CitiesModule,
    ModelParamsModule,
  ],
  controllers: [BaselinesController],
  providers: [BaselinesService, BaselinesMapper],
  exports: [BaselinesService],
})
export class BaselinesModule {}
