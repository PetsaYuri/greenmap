import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { isDeepStrictEqual } from 'node:util'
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
import type { ComputedBaseline } from './interfaces/computed-baseline.interface.js'
import { COPY_BUILDING_ACCESS_QUERY } from './queries/copy-building-access.query.js'
import { COPY_CELL_INDICATORS_QUERY } from './queries/copy-cell-indicators.query.js'
import { COPY_GREEN_FLAT_QUERY } from './queries/copy-green-flat.query.js'
import { FIND_AFFECTED_CELLS_QUERY } from './queries/find-affected-cells.query.js'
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

  hasCurrentBaseline(): Promise<boolean> {
    return this.baselineVersionRepository.existsBy({ isCurrent: true })
  }

  async createBaseline(): Promise<BaselineVersionDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const paramsSnapshot = await this.modelParamsService.findAllValues()

    return this.createVersion(cityId, paramsSnapshot)
  }

  async createIncrementalBaseline(): Promise<BaselineVersionDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const currentVersion = await this.baselineVersionRepository.findOneBy({
      cityId,
      isCurrent: true,
    })

    if (!currentVersion) {
      throw new ConflictException(
        'There is no current baseline version, a full recalculation is required',
      )
    }

    const paramsSnapshot = await this.modelParamsService.findAllValues()

    if (!isDeepStrictEqual(paramsSnapshot, currentVersion.paramsSnapshot)) {
      throw new ConflictException(
        'The model parameters have changed, a full recalculation is required',
      )
    }

    return this.createVersion(cityId, paramsSnapshot, currentVersion.id)
  }

  private async createVersion(
    cityId: number,
    paramsSnapshot: Record<string, number>,
    previousVersionId?: number,
  ): Promise<BaselineVersionDto> {
    const startedAt = Date.now()
    const computedBaseline =
      await this.baselineVersionRepository.manager.transaction(
        (entityManager) =>
          this.computeVersion(
            entityManager,
            cityId,
            paramsSnapshot,
            previousVersionId,
          ),
      )
    const baselineVersion = this.baselinesMapper.toDto(
      computedBaseline,
      Date.now() - startedAt,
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
    previousVersionId?: number,
  ): Promise<ComputedBaseline> {
    const cellCount = await entityManager.countBy(CellEntity, { cityId })

    if (cellCount === 0) {
      throw new ConflictException('The city grid has not been generated yet')
    }

    const affectedCellIds = previousVersionId
      ? await this.findAffectedCellIds(
          entityManager,
          previousVersionId,
          cityId,
          paramsSnapshot[MODEL_PARAM_KEYS.ACCESS_RADIUS],
        )
      : null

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

    let copiedBuildingCount = 0

    if (affectedCellIds) {
      const copyParameters = [
        baselineVersion.id,
        previousVersionId,
        affectedCellIds,
      ]

      await this.insertRows(
        entityManager,
        COPY_GREEN_FLAT_QUERY,
        copyParameters,
      )

      copiedBuildingCount = await this.insertRows(
        entityManager,
        COPY_BUILDING_ACCESS_QUERY,
        copyParameters,
      )

      await this.insertRows(
        entityManager,
        COPY_CELL_INDICATORS_QUERY,
        copyParameters,
      )
    }

    await this.insertRows(entityManager, INSERT_GREEN_FLAT_QUERY, [
      baselineVersion.id,
      cityId,
      JSON.stringify(this.baselinesMapper.toCrownShares(paramsSnapshot)),
      paramsSnapshot[MODEL_PARAM_KEYS.AGE_COEFFICIENT_YOUNG],
      UNPLANTABLE_CONTEXT_CATEGORIES,
      ContextCategory.ROAD,
      PLANTABLE_ROAD_KINDS,
      affectedCellIds,
    ])

    const insertedBuildingCount = await this.insertRows(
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
        affectedCellIds,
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
        affectedCellIds,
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

    return {
      baselineVersion,
      cells: cellCount,
      buildings: copiedBuildingCount + insertedBuildingCount,
      recalculatedCells: indicatorCount,
    }
  }

  private async findAffectedCellIds(
    entityManager: EntityManager,
    previousVersionId: number,
    cityId: number,
    accessRadius: number,
  ): Promise<number[]> {
    const cells: { id: number }[] = await entityManager.query(
      FIND_AFFECTED_CELLS_QUERY,
      [previousVersionId, cityId, accessRadius],
    )

    if (cells.length === 0) {
      throw new ConflictException(
        'There are no changes since the current version',
      )
    }

    return cells.map(({ id }) => id)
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
