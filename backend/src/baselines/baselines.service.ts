import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { EntityManager, Repository } from 'typeorm'
import { CellEntity } from '../cells/cell.entity.js'
import { CitiesService } from '../cities/cities.service.js'
import { ModelParamsService } from '../model-params/model-params.service.js'
import { PLANTABLE_ROAD_KINDS } from '../shared/constants/plantable-road-kinds.js'
import { UNPLANTABLE_CONTEXT_CATEGORIES } from '../shared/constants/unplantable-context-categories.js'
import { ContextCategory } from '../shared/enums/context-category.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { BaselineVersionEntity } from './baseline-version.entity.js'
import { BaselinesMapper } from './baselines.mapper.js'
import { BaselineVersionDto } from './dto/baseline-version.dto.js'
import { CurrentBaselineDto } from './dto/current-baseline.dto.js'
import { INSERT_BUILDING_ACCESS_QUERY } from './queries/insert-building-access.query.js'
import { INSERT_CELL_INDICATORS_QUERY } from './queries/insert-cell-indicators.query.js'
import { INSERT_GREEN_FLAT_QUERY } from './queries/insert-green-flat.query.js'

@Injectable()
export class BaselinesService {
  private readonly logger = new Logger(BaselinesService.name)

  constructor(
    @InjectRepository(BaselineVersionEntity)
    private readonly baselineVersionRepository: Repository<BaselineVersionEntity>,
    private readonly citiesService: CitiesService,
    private readonly modelParamsService: ModelParamsService,
    private readonly baselinesMapper: BaselinesMapper,
  ) {}

  async getCurrentBaseline(): Promise<CurrentBaselineDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const baselineVersion = await this.baselineVersionRepository.findOneBy({
      cityId,
      isCurrent: true,
    })

    if (!baselineVersion) {
      throw new NotFoundException('There is no current baseline version')
    }

    return this.baselinesMapper.toCurrentDto(baselineVersion)
  }

  async createBaseline(): Promise<BaselineVersionDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const paramsSnapshot = await this.modelParamsService.findAllValues()
    const baselineVersion =
      await this.baselineVersionRepository.manager.transaction(
        (entityManager) =>
          this.computeVersion(entityManager, cityId, paramsSnapshot),
      )
    this.logger.log(
      `Created baseline version: ${JSON.stringify(baselineVersion)}`,
    )

    return baselineVersion
  }

  private async computeVersion(
    entityManager: EntityManager,
    cityId: number,
    paramsSnapshot: Record<string, number>,
  ): Promise<BaselineVersionDto> {
    const cellCount = await entityManager.countBy(CellEntity, { cityId })

    if (cellCount === 0) {
      throw new ConflictException('The city grid has not been generated yet')
    }

    const baselineVersionRepository = entityManager.getRepository(
      BaselineVersionEntity,
    )

    const baselineVersion = await baselineVersionRepository.save(
      baselineVersionRepository.create({
        cityId,
        paramsSnapshot,
        isCurrent: false,
      }),
    )

    await this.insertRows(entityManager, INSERT_GREEN_FLAT_QUERY, [
      baselineVersion.id,
      cityId,
      JSON.stringify(this.baselinesMapper.toCrownShares(paramsSnapshot)),
      paramsSnapshot[MODEL_PARAM_KEYS.AGE_COEFFICIENT_YOUNG],
      UNPLANTABLE_CONTEXT_CATEGORIES,
      ContextCategory.ROAD,
      PLANTABLE_ROAD_KINDS,
    ])

    const buildingCount = await this.insertRows(
      entityManager,
      INSERT_BUILDING_ACCESS_QUERY,
      [
        baselineVersion.id,
        cityId,
        paramsSnapshot[MODEL_PARAM_KEYS.MIN_GREEN_AREA],
        paramsSnapshot[MODEL_PARAM_KEYS.ACCESS_RADIUS],
        UNPLANTABLE_CONTEXT_CATEGORIES,
        ContextCategory.ROAD,
        PLANTABLE_ROAD_KINDS,
      ],
    )

    const indicatorCount = await this.insertRows(
      entityManager,
      INSERT_CELL_INDICATORS_QUERY,
      [
        baselineVersion.id,
        cityId,
        paramsSnapshot[MODEL_PARAM_KEYS.COOLING_COEFFICIENT],
        paramsSnapshot[MODEL_PARAM_KEYS.CO2_ABSORPTION],
        paramsSnapshot[MODEL_PARAM_KEYS.POLLUTANT_REMOVAL],
      ],
    )

    await baselineVersionRepository.update(
      { cityId, isCurrent: true },
      { isCurrent: false },
    )

    await baselineVersionRepository.update(baselineVersion.id, {
      isCurrent: true,
    })
    baselineVersion.isCurrent = true

    return this.baselinesMapper.toDto(
      baselineVersion,
      indicatorCount,
      buildingCount,
    )
  }

  private async insertRows(
    entityManager: EntityManager,
    query: string,
    parameters: unknown[],
  ): Promise<number> {
    const [{ count }]: { count: number }[] = await entityManager.query(
      query,
      parameters,
    )

    return count
  }
}
