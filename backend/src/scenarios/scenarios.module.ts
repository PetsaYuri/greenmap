import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { BaselineVersionEntity } from '../baselines/baseline-version.entity.js'
import { CitiesModule } from '../cities/cities.module.js'
import { ModelParamsModule } from '../model-params/model-params.module.js'
import { ScenarioEntity } from './scenario.entity.js'
import { ScenariosController } from './scenarios.controller.js'
import { ScenariosMapper } from './scenarios.mapper.js'
import { ScenariosService } from './scenarios.service.js'

@Module({
  imports: [
    TypeOrmModule.forFeature([BaselineVersionEntity, ScenarioEntity]),
    CitiesModule,
    ModelParamsModule,
  ],
  controllers: [ScenariosController],
  providers: [ScenariosService, ScenariosMapper],
})
export class ScenariosModule {}
