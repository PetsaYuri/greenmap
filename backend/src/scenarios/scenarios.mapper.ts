import { Injectable } from '@nestjs/common'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import type { ModelParamRange } from '../model-params/interfaces/model-param-range.interface.js'
import { AgeCategory } from '../shared/enums/age-category.js'
import type { ScenarioCalculation } from '../shared/interfaces/scenario-calculation.interface.js'
import { CROWN_SHARE_PARAM_KEYS } from '../utils/constants/crown-share-param-keys.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { combineUncertainties } from '../utils/functions/combine-uncertainties.js'
import { getPrecisionLevel } from '../utils/functions/get-precision-level.js'
import { getRelativeUncertainty } from '../utils/functions/get-relative-uncertainty.js'
import { IndicatorChangeDto } from './dto/indicator-change.dto.js'
import { IndicatorPrecisionDto } from './dto/indicator-precision.dto.js'
import { ScenarioCalculationDto } from './dto/scenario-calculation.dto.js'
import { ScenarioCellResultDto } from './dto/scenario-cell-result.dto.js'
import { ScenarioEfficiencyDto } from './dto/scenario-efficiency.dto.js'
import { ScenarioListItemDto } from './dto/scenario-list-item.dto.js'
import { ScenarioPlantingAreaDto } from './dto/scenario-planting-area.dto.js'
import { ScenarioPlantingDto } from './dto/scenario-planting.dto.js'
import { ScenarioPrecisionDto } from './dto/scenario-precision.dto.js'
import { ScenarioSummaryDto } from './dto/scenario-summary.dto.js'
import { ScenarioDto } from './dto/scenario.dto.js'
import type { IndicatorUncertainties } from './interfaces/indicator-uncertainties.interface.js'
import type { ScenarioCellRow } from './interfaces/scenario-cell-row.interface.js'
import { ScenarioEntity } from './scenario.entity.js'

@Injectable()
export class ScenariosMapper {
  toListItemDto({
    id,
    name,
    baselineVersionId,
    isPublished,
    publicCode,
    createdAt,
    updatedAt,
  }: ScenarioEntity): ScenarioListItemDto {
    return plainToInstance(ScenarioListItemDto, {
      id,
      name,
      baselineVersionId,
      isPublished,
      publicCode,
      createdAt,
      updatedAt,
    })
  }

  toDto(scenario: ScenarioEntity): ScenarioDto {
    const { plantings, forecast } = scenario

    return plainToInstance(ScenarioDto, {
      ...this.toListItemDto(scenario),
      plantings,
      forecast,
    })
  }

  toContent(
    plantings: ScenarioPlantingDto[],
    calculation: ScenarioCalculationDto,
  ): Pick<ScenarioEntity, 'baselineVersionId' | 'plantings' | 'forecast'> {
    return {
      baselineVersionId: calculation.baselineVersionId,
      plantings: plantings.map(({ geometry, type, crownShare, age }) => ({
        geometry,
        type,
        crown_share: crownShare ?? null,
        age,
      })),
      forecast: instanceToPlain(calculation) as ScenarioCalculation,
    }
  }

  toEffectiveCrownShare(
    { type, crownShare, age }: ScenarioPlantingDto,
    paramsSnapshot: Record<string, number>,
  ): number {
    const share = crownShare ?? paramsSnapshot[CROWN_SHARE_PARAM_KEYS[type]]
    const ageCoefficient =
      age === AgeCategory.YOUNG
        ? paramsSnapshot[MODEL_PARAM_KEYS.AGE_COEFFICIENT_YOUNG]
        : 1

    return share * ageCoefficient
  }

  toUncertainties(
    plantings: ScenarioPlantingDto[],
    paramsSnapshot: Record<string, number>,
    ranges: Record<string, ModelParamRange>,
  ): IndicatorUncertainties {
    const toParamUncertainty = (key: string) =>
      getRelativeUncertainty(
        paramsSnapshot[key],
        ranges[key]?.minValue ?? null,
        ranges[key]?.maxValue ?? null,
      )
    const crownShareUncertainty = Math.max(
      0,
      ...plantings
        .filter(
          ({ crownShare }) => crownShare === undefined || crownShare === null,
        )
        .map(({ type }) => toParamUncertainty(CROWN_SHARE_PARAM_KEYS[type])),
    )
    const ageUncertainty = plantings.some(
      ({ age }) => age === AgeCategory.YOUNG,
    )
      ? toParamUncertainty(MODEL_PARAM_KEYS.AGE_COEFFICIENT_YOUNG)
      : 0
    const crownUncertainties = [crownShareUncertainty, ageUncertainty]

    return {
      greeningShare: 0,
      crownCover: combineUncertainties(crownUncertainties),
      accessShare: 0,
      cooling: combineUncertainties([
        ...crownUncertainties,
        toParamUncertainty(MODEL_PARAM_KEYS.COOLING_COEFFICIENT),
      ]),
      co2Absorption: combineUncertainties([
        ...crownUncertainties,
        toParamUncertainty(MODEL_PARAM_KEYS.CO2_ABSORPTION),
      ]),
      pollutantRemoval: combineUncertainties([
        ...crownUncertainties,
        toParamUncertainty(MODEL_PARAM_KEYS.POLLUTANT_REMOVAL),
      ]),
    }
  }

  toCalculationDto(
    baselineVersionId: number,
    rows: ScenarioCellRow[],
    plantableAreas: number[],
    uncertainties: IndicatorUncertainties,
  ): ScenarioCalculationDto {
    const plantingArea = plantableAreas.reduce(
      (total, plantableArea) => total + plantableArea,
      0,
    )

    return plainToInstance(ScenarioCalculationDto, {
      baselineVersionId,
      plantings: plantableAreas.map((plantableArea) =>
        plainToInstance(ScenarioPlantingAreaDto, {
          plantableAreaSquareMeters: Math.round(plantableArea),
        }),
      ),
      cells: rows.map((row) => this.toCellResultDto(row, uncertainties)),
      summary: this.toSummaryDto(rows, plantingArea, uncertainties),
    })
  }

  private toCellResultDto(
    row: ScenarioCellRow,
    uncertainties: IndicatorUncertainties,
  ): ScenarioCellResultDto {
    return plainToInstance(ScenarioCellResultDto, {
      id: row.cellId,
      inspireCode: row.inspireCode,
      newGreenAreaSquareMeters: Math.round(row.greenAreaDelta),
      replacedGreenAreaSquareMeters: Math.round(row.replacedArea),
      crownOnFreeLandSquareMeters: Math.round(row.crownOnFreeLand),
      crownOnReplacedLandSquareMeters: Math.round(row.crownOnReplacedLand),
      greeningShare: this.toIndicatorChange(
        row.greeningShare,
        row.greeningShareDelta,
        uncertainties.greeningShare,
      ),
      crownCover: this.toIndicatorChange(
        row.crownCover,
        row.crownCoverDelta,
        uncertainties.crownCover,
      ),
      accessShare: this.toIndicatorChange(
        row.accessShare,
        row.accessShareDelta,
        uncertainties.accessShare,
      ),
      cooling: this.toIndicatorChange(
        row.cooling,
        row.coolingDelta,
        uncertainties.cooling,
      ),
      co2Absorption: this.toIndicatorChange(
        row.co2Absorption,
        row.co2AbsorptionDelta,
        uncertainties.co2Absorption,
      ),
      pollutantRemoval: this.toIndicatorChange(
        row.pollutantRemoval,
        row.pollutantRemovalDelta,
        uncertainties.pollutantRemoval,
      ),
    })
  }

  private toIndicatorChange(
    current: number | null,
    delta: number | null,
    uncertainty: number,
  ): IndicatorChangeDto {
    return plainToInstance(IndicatorChangeDto, {
      current,
      forecast: current === null || delta === null ? null : current + delta,
      delta,
      error: delta === null ? null : uncertainty * Math.abs(delta),
    })
  }

  private toSummaryDto(
    rows: ScenarioCellRow[],
    plantingArea: number,
    uncertainties: IndicatorUncertainties,
  ): ScenarioSummaryDto {
    return plainToInstance(ScenarioSummaryDto, {
      plantingAreaSquareMeters: Math.round(plantingArea),
      newGreenAreaSquareMeters: Math.round(
        this.sum(rows, (row) => row.greenAreaDelta),
      ),
      newCrownAreaSquareMeters: Math.round(
        this.sum(rows, (row) => row.crownAreaDelta),
      ),
      co2AbsorptionDelta: this.sum(rows, (row) => row.co2AbsorptionDelta),
      pollutantRemovalDelta: this.sum(rows, (row) => row.pollutantRemovalDelta),
      buildingsGainingAccess: this.sum(
        rows,
        (row) => row.buildingsGainingAccess,
      ),
      precision: this.toPrecisionDto(uncertainties),
      efficiency: this.toEfficiencyDto(rows, plantingArea),
    })
  }

  private toPrecisionDto(
    uncertainties: IndicatorUncertainties,
  ): ScenarioPrecisionDto {
    return plainToInstance(
      ScenarioPrecisionDto,
      Object.fromEntries(
        Object.entries(uncertainties).map(([indicator, uncertainty]) => [
          indicator,
          plainToInstance(IndicatorPrecisionDto, {
            uncertainty,
            precision: Math.max(0, 1 - uncertainty) * 100,
            level: getPrecisionLevel(uncertainty),
          }),
        ]),
      ),
    )
  }

  private toEfficiencyDto(
    rows: ScenarioCellRow[],
    plantingArea: number,
  ): ScenarioEfficiencyDto {
    const hectares = plantingArea * 1e-4
    const perHectare = (select: (row: ScenarioCellRow) => number) =>
      hectares > 0 ? this.sum(rows, select) / hectares : 0

    return plainToInstance(ScenarioEfficiencyDto, {
      greeningShare: perHectare((row) => row.greenAreaDelta),
      crownCover: perHectare(
        (row) => (row.crownCoverDelta * row.areaSquareMeters) / 100,
      ),
      accessShare: perHectare((row) => row.buildingsGainingAccess),
      cooling: perHectare(
        (row) => row.coolingDelta * row.areaSquareMeters * 1e-4,
      ),
      co2Absorption: perHectare((row) => row.co2AbsorptionDelta),
      pollutantRemoval: perHectare((row) => row.pollutantRemovalDelta),
    })
  }

  private sum(
    rows: ScenarioCellRow[],
    select: (row: ScenarioCellRow) => number,
  ): number {
    return rows.reduce((total, row) => total + select(row), 0)
  }
}
