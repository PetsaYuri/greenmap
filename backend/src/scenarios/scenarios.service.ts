import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { BaselineVersionEntity } from '../baselines/baseline-version.entity.js'
import { CitiesService } from '../cities/cities.service.js'
import { ModelParamsService } from '../model-params/model-params.service.js'
import { PLANTABLE_ROAD_KINDS } from '../shared/constants/plantable-road-kinds.js'
import { UNPLANTABLE_CONTEXT_CATEGORIES } from '../shared/constants/unplantable-context-categories.js'
import { ContextCategory } from '../shared/enums/context-category.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { ScenarioCalculationRequestDto } from './dto/scenario-calculation-request.dto.js'
import { ScenarioCalculationDto } from './dto/scenario-calculation.dto.js'
import type { CheckedPlanting } from './interfaces/checked-planting.interface.js'
import type { ScenarioCellRow } from './interfaces/scenario-cell-row.interface.js'
import { CALCULATE_SCENARIO_QUERY } from './queries/calculate-scenario.query.js'
import { VALIDATE_PLANTINGS_QUERY } from './queries/validate-plantings.query.js'
import { ScenariosMapper } from './scenarios.mapper.js'

@Injectable()
export class ScenariosService {
  constructor(
    @InjectRepository(BaselineVersionEntity)
    private readonly baselineVersionRepository: Repository<BaselineVersionEntity>,
    private readonly citiesService: CitiesService,
    private readonly modelParamsService: ModelParamsService,
    private readonly scenariosMapper: ScenariosMapper,
  ) {}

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

    const plantingArea = await this.checkPlantings(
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
      plantingArea,
      this.scenariosMapper.toUncertainties(plantings, paramsSnapshot, ranges),
    )
  }

  private async checkPlantings(
    geometries: unknown[],
    cityId: number,
  ): Promise<number> {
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

    return checkedPlantings.reduce(
      (total, { plantableArea }) => total + plantableArea,
      0,
    )
  }
}
