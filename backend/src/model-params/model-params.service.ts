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
    private readonly repository: Repository<ModelParam>,
    private readonly mapper: ModelParamsMapper,
  ) {}

  async findAll(): Promise<ReadModelParamDto[]> {
    const params = await this.repository.find({ order: { key: 'ASC' } })
    return params.map((param) => this.mapper.toReadDto(param))
  }

  async findByKey(key: string): Promise<ReadModelParamDto> {
    return this.mapper.toReadDto(await this.loadEntityOrThrow(key))
  }

  async update(key: string, changes: UpdateModelParamDto): Promise<ModelParam> {
    const param = await this.loadEntityOrThrow(key)

    const updated = this.repository.merge(param, changes)
    this.assertValueWithinMinMax(updated)
    return this.repository.save(updated)
  }

  private async loadEntityOrThrow(key: string): Promise<ModelParam> {
    const param = await this.repository.findOneBy({ key })
    if (!param) {
      throw new NotFoundException(`Model parameter "${key}" not found`)
    }
    return param
  }

  private assertValueWithinMinMax({ value, minValue, maxValue }: ModelParam) {
    if (minValue === null && maxValue === null) return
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
