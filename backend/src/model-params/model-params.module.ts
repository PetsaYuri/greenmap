import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ModelParam } from './model-param.entity.js'
import { ModelParamsController } from './model-params.controller.js'
import { ModelParamsMapper } from './model-params.mapper.js'
import { ModelParamsService } from './model-params.service.js'

@Module({
  imports: [TypeOrmModule.forFeature([ModelParam])],
  controllers: [ModelParamsController],
  providers: [ModelParamsService, ModelParamsMapper],
  exports: [ModelParamsService],
})
export class ModelParamsModule {}
