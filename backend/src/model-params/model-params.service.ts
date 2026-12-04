import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { ReadModelParamDto } from './dto/read-model-param.dto.js'
import { UpdateModelParamDto } from './dto/update-model-param.dto.js'
import { ModelParam } from './model-param.entity.js'
import { ModelParamsMapper } from './model-params.mapper.js'

@Injectable()
export class ModelParamsService {
  constructor(
    @InjectRepository(ModelParam)
    private readonly modelParamRepository: Repository<ModelParam>,
    private readonly modelParamsMapper: ModelParamsMapper,
  ) {}

  async findAll(): Promise<ReadModelParamDto[]> {
    const modelParams = await this.modelParamRepository.find({
      order: { key: 'ASC' },
    })

    return modelParams.map((modelParam) =>
      this.modelParamsMapper.toReadDto(modelParam),
    )
  }

  async findByKey(key: string): Promise<ReadModelParamDto> {
    const modelParam = await this.loadEntityOrThrow(key)

    return this.modelParamsMapper.toReadDto(modelParam)
  }

  async update(key: string, changes: UpdateModelParamDto): Promise<ModelParam> {
    const modelParam = await this.loadEntityOrThrow(key)
    const updatedModelParam = this.modelParamRepository.merge(
      modelParam,
      changes,
    )

    this.assertValueWithinMinMax(updatedModelParam)

    return this.modelParamRepository.save(updatedModelParam)
  }

  private async loadEntityOrThrow(key: string): Promise<ModelParam> {
    const modelParam = await this.modelParamRepository.findOneBy({ key })

    if (!modelParam) {
      throw new NotFoundException(`Model parameter "${key}" not found`)
    }

    return modelParam
  }

  private assertValueWithinMinMax({ value, minValue, maxValue }: ModelParam) {
    if (minValue === null && maxValue === null) {
      return
    }

    if (minValue === null || maxValue === null) {
      throw new BadRequestException(
        'minValue and maxValue must be set together or both be null',
      )
    }

    if (value < minValue || value > maxValue) {
      throw new BadRequestException(
        `value must be between ${minValue} and ${maxValue}`,
      )
    }
  }
}
