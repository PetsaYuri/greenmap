import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { ReadModelParamDto } from './dto/read-model-param.dto.js'
import { UpdateModelParamDto } from './dto/update-model-param.dto.js'
import type { ModelParamRange } from './interfaces/model-param-range.interface.js'
import { ModelParam } from './model-param.entity.js'
import { ModelParamsMapper } from './model-params.mapper.js'
import { MODEL_PARAM_UPPER_LIMITS } from '../utils/constants/model-param-upper-limits.js'
import { POSITIVE_MODEL_PARAM_KEYS } from '../utils/constants/positive-model-param-keys.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppResponse } from '../utils/response/app-response.js'

@Injectable()
export class ModelParamsService {
  constructor(
    @InjectRepository(ModelParam)
    private readonly modelParamRepository: Repository<ModelParam>,
    private readonly modelParamsMapper: ModelParamsMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
  ) {}

  async findAll(
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ReadModelParamDto[]>> {
    const { page, size } = paginationQuery
    const [modelParams, total] = await this.modelParamRepository.findAndCount({
      order: { key: 'ASC' },
      skip: page * size,
      take: size,
    })

    return new AppResponse(
      modelParams.map((modelParam) =>
        this.modelParamsMapper.toReadDto(modelParam),
      ),
      this.appPaginationMapper.toPagination(paginationQuery, total),
    )
  }

  async findByKey(key: string): Promise<ReadModelParamDto> {
    const modelParam = await this.loadEntityOrThrow(key)

    return this.modelParamsMapper.toReadDto(modelParam)
  }

  async findAllValues(): Promise<Record<string, number>> {
    const modelParams = await this.modelParamRepository.find()

    return this.modelParamsMapper.toValues(modelParams)
  }

  async findAllRanges(): Promise<Record<string, ModelParamRange>> {
    const modelParams = await this.modelParamRepository.find()

    return this.modelParamsMapper.toRanges(modelParams)
  }

  async update(key: string, changes: UpdateModelParamDto): Promise<ModelParam> {
    const modelParam = await this.loadEntityOrThrow(key)
    const updatedModelParam = this.modelParamRepository.merge(
      modelParam,
      changes,
    )

    this.assertWithinModelLimits(updatedModelParam)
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

  private assertWithinModelLimits({
    key,
    value,
    minValue,
    maxValue,
  }: ModelParam) {
    const upperLimit = MODEL_PARAM_UPPER_LIMITS[key]
    const values = [value, minValue, maxValue].filter(
      (paramValue) => paramValue !== null,
    )

    if (
      upperLimit !== undefined &&
      values.some((paramValue) => paramValue > upperLimit)
    ) {
      throw new BadRequestException(
        `value, minValue and maxValue of "${key}" must not exceed ${upperLimit}`,
      )
    }

    if (
      POSITIVE_MODEL_PARAM_KEYS.includes(key) &&
      values.some((paramValue) => paramValue <= 0)
    ) {
      throw new BadRequestException(
        `value, minValue and maxValue of "${key}" must be greater than 0`,
      )
    }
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
