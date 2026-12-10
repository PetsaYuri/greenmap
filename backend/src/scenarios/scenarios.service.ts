import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { FindOptionsWhere, Repository } from 'typeorm'
import { BaselineVersionEntity } from '../baselines/baseline-version.entity.js'
import { CitiesService } from '../cities/cities.service.js'
import { ModelParamsService } from '../model-params/model-params.service.js'
import { PLANTABLE_ROAD_KINDS } from '../shared/constants/plantable-road-kinds.js'
import { UNPLANTABLE_CONTEXT_CATEGORIES } from '../shared/constants/unplantable-context-categories.js'
import { ContextCategory } from '../shared/enums/context-category.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { AppResponse } from '../utils/response/app-response.js'
import { CreateScenarioRequestDto } from './dto/create-scenario-request.dto.js'
import { ScenarioCalculationRequestDto } from './dto/scenario-calculation-request.dto.js'
import { ScenarioCalculationDto } from './dto/scenario-calculation.dto.js'
import { ScenarioListItemDto } from './dto/scenario-list-item.dto.js'
import { ScenarioDto } from './dto/scenario.dto.js'
import { UpdateScenarioRequestDto } from './dto/update-scenario-request.dto.js'
import type { CheckedPlanting } from './interfaces/checked-planting.interface.js'
import type { ScenarioCellRow } from './interfaces/scenario-cell-row.interface.js'
import { CALCULATE_SCENARIO_QUERY } from './queries/calculate-scenario.query.js'
import { VALIDATE_PLANTINGS_QUERY } from './queries/validate-plantings.query.js'
import { ScenarioEntity } from './scenario.entity.js'
import { ScenariosMapper } from './scenarios.mapper.js'

@Injectable()
export class ScenariosService {
  constructor(
    @InjectRepository(BaselineVersionEntity)
    private readonly baselineVersionRepository: Repository<BaselineVersionEntity>,
    private readonly citiesService: CitiesService,
    private readonly modelParamsService: ModelParamsService,
    private readonly scenariosMapper: ScenariosMapper,
    @InjectRepository(ScenarioEntity)
    private readonly scenarioRepository: Repository<ScenarioEntity>,
    private readonly appPaginationMapper: AppPaginationMapper,
    private readonly configService: ConfigService,
  ) {}

  async create(
    userId: number,
    { name, plantings }: CreateScenarioRequestDto,
  ): Promise<ScenarioDto> {
    this.checkNameLength(name)

    const calculation = await this.calculate({ plantings })
    const scenario = this.scenarioRepository.create({
      userId,
      name,
      ...this.scenariosMapper.toContent(plantings, calculation),
    })

    return this.scenariosMapper.toDto(
      await this.scenarioRepository.save(scenario),
    )
  }

  findAll(
    userId: number,
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ScenarioListItemDto[]>> {
    return this.findPage({ userId }, paginationQuery)
  }

  findAllPublished(
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ScenarioListItemDto[]>> {
    return this.findPage({ isPublished: true }, paginationQuery)
  }

  async findById(id: number, userId: number): Promise<ScenarioDto> {
    const scenario = await this.loadScenarioOrThrow(id, userId)

    return this.scenariosMapper.toDto(scenario)
  }

  async findPublishedByCode(publicCode: string): Promise<ScenarioDto> {
    const scenario = await this.scenarioRepository.findOneBy({
      publicCode,
      isPublished: true,
    })

    if (!scenario) {
      throw new NotFoundException('Published scenario not found')
    }

    return this.scenariosMapper.toDto(scenario)
  }

  async update(
    id: number,
    userId: number,
    { name, plantings, isPublished }: UpdateScenarioRequestDto,
  ): Promise<ScenarioDto> {
    const scenario = await this.loadScenarioOrThrow(id, userId)

    if (isPublished !== undefined) {
      scenario.isPublished = isPublished
    }

    if (name) {
      this.checkNameLength(name)
      scenario.name = name
    }

    if (plantings) {
      Object.assign(
        scenario,
        this.scenariosMapper.toContent(
          plantings,
          await this.calculate({ plantings }),
        ),
      )
    }

    return this.scenariosMapper.toDto(
      await this.scenarioRepository.save(scenario),
    )
  }

  async delete(id: number, userId: number): Promise<void> {
    const { affected } = await this.scenarioRepository.delete({ id, userId })

    if (!affected) {
      throw new NotFoundException(`Scenario ${id} not found`)
    }
  }

  async calculate({
    plantings,
  }: ScenarioCalculationRequestDto): Promise<ScenarioCalculationDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const baselineVersion = await this.baselineVersionRepository.findOneBy({
      cityId,
      isCurrent: true,
    })

    if (!baselineVersion) {
      throw new ConflictException('Compute the baseline indicators first')
    }

    const plantableAreas = await this.checkPlantings(
      plantings.map(({ geometry }) => geometry),
      cityId,
    )

    const { id, paramsSnapshot } = baselineVersion
    const ranges = await this.modelParamsService.findAllRanges()
    const scenarioPlantings = plantings.map((planting) => ({
      geometry: planting.geometry,
      effective_crown_share: this.scenariosMapper.toEffectiveCrownShare(
        planting,
        paramsSnapshot,
      ),
    }))

    const rows: ScenarioCellRow[] = await this.baselineVersionRepository.query(
      CALCULATE_SCENARIO_QUERY,
      [
        JSON.stringify(scenarioPlantings),
        cityId,
        id,
        paramsSnapshot[MODEL_PARAM_KEYS.ACCESS_RADIUS],
        paramsSnapshot[MODEL_PARAM_KEYS.MIN_GREEN_AREA],
        paramsSnapshot[MODEL_PARAM_KEYS.COOLING_COEFFICIENT],
        paramsSnapshot[MODEL_PARAM_KEYS.CO2_ABSORPTION],
        paramsSnapshot[MODEL_PARAM_KEYS.POLLUTANT_REMOVAL],
        UNPLANTABLE_CONTEXT_CATEGORIES,
        ContextCategory.ROAD,
        PLANTABLE_ROAD_KINDS,
      ],
    )

    return this.scenariosMapper.toCalculationDto(
      id,
      rows,
      plantableAreas,
      this.scenariosMapper.toUncertainties(plantings, paramsSnapshot, ranges),
    )
  }

  private async findPage(
    where: FindOptionsWhere<ScenarioEntity>,
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ScenarioListItemDto[]>> {
    const { page, size } = paginationQuery
    const [scenarios, total] = await this.scenarioRepository.findAndCount({
      select: {
        id: true,
        name: true,
        baselineVersionId: true,
        isPublished: true,
        publicCode: true,
        createdAt: true,
        updatedAt: true,
      },
      where,
      order: { createdAt: 'DESC' },
      skip: page * size,
      take: size,
    })

    return new AppResponse(
      scenarios.map((scenario) => this.scenariosMapper.toListItemDto(scenario)),
      this.appPaginationMapper.toPagination(paginationQuery, total),
    )
  }

  private async loadScenarioOrThrow(
    id: number,
    userId: number,
  ): Promise<ScenarioEntity> {
    const scenario = await this.scenarioRepository.findOneBy({ id, userId })

    if (!scenario) {
      throw new NotFoundException(`Scenario ${id} not found`)
    }

    return scenario
  }

  private checkNameLength(name: string): void {
    const maxLength = Number(this.configService.get('SCENARIO_NAME_MAX_LENGTH'))

    if (name.length > maxLength) {
      throw new BadRequestException(
        `The name must have at most ${maxLength} characters`,
      )
    }
  }

  private async checkPlantings(
    geometries: unknown[],
    cityId: number,
  ): Promise<number[]> {
    const checkedPlantings: CheckedPlanting[] =
      await this.baselineVersionRepository.query(VALIDATE_PLANTINGS_QUERY, [
        JSON.stringify(geometries),
        cityId,
        UNPLANTABLE_CONTEXT_CATEGORIES,
        ContextCategory.ROAD,
        PLANTABLE_ROAD_KINDS,
      ])

    for (const {
      position,
      isValid,
      invalidReason,
      areaInCity,
      plantableArea,
      overlappingPositions,
    } of checkedPlantings) {
      if (!isValid) {
        throw new BadRequestException(
          `Planting ${position} has an invalid polygon: ${invalidReason}`,
        )
      }

      if (areaInCity === 0) {
        throw new BadRequestException(
          `Planting ${position} lies outside the city`,
        )
      }

      if (plantableArea === 0) {
        throw new BadRequestException(
          `Planting ${position} lies entirely on unplantable land (buildings, roads, railways, water or parking)`,
        )
      }

      if (overlappingPositions) {
        throw new BadRequestException(
          `Planting ${position} overlaps plantings ${overlappingPositions.join(', ')}`,
        )
      }
    }

    return checkedPlantings.map(({ plantableArea }) => plantableArea)
  }
}
