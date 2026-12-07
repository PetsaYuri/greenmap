import { Injectable } from '@nestjs/common'
import { ReadModelParamDto } from './dto/read-model-param.dto.js'
import { ModelParam } from './model-param.entity.js'

@Injectable()
export class ModelParamsMapper {
  toReadDto({ key, value, description }: ModelParam): ReadModelParamDto {
    return { key, value, description }
  }

  toValues(modelParams: ModelParam[]): Record<string, number> {
    return Object.fromEntries(modelParams.map(({ key, value }) => [key, value]))
  }
}
