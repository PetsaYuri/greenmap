import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { AgeCategory } from '../shared/enums/age-category.js'
import { CROWN_SHARE_PARAM_KEYS } from '../utils/constants/crown-share-param-keys.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { IndicatorChangeDto } from './dto/indicator-change.dto.js'
import { ScenarioCalculationDto } from './dto/scenario-calculation.dto.js'
import { ScenarioCellResultDto } from './dto/scenario-cell-result.dto.js'
import { ScenarioPlantingDto } from './dto/scenario-planting.dto.js'
import { ScenarioSummaryDto } from './dto/scenario-summary.dto.js'
import type { ScenarioCellRow } from './interfaces/scenario-cell-row.interface.js'

@Injectable()
export class ScenariosMapper {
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

  toCalculationDto(
    baselineVersionId: number,
    rows: ScenarioCellRow[],
  ): ScenarioCalculationDto {
    return plainToInstance(ScenarioCalculationDto, {
      baselineVersionId,
      cells: rows.map((row) => this.toCellResultDto(row)),
      summary: this.toSummaryDto(rows),
    })
  }

  private toCellResultDto(row: ScenarioCellRow): ScenarioCellResultDto {
    return plainToInstance(ScenarioCellResultDto, {
      id: row.cellId,
      inspireCode: row.inspireCode,
      greeningShare: this.toIndicatorChange(
        row.greeningShare,
        row.greeningShareDelta,
      ),
      crownCover: this.toIndicatorChange(row.crownCover, row.crownCoverDelta),
      accessShare: this.toIndicatorChange(
        row.accessShare,
        row.accessShareDelta,
      ),
      cooling: this.toIndicatorChange(row.cooling, row.coolingDelta),
      co2Absorption: this.toIndicatorChange(
        row.co2Absorption,
        row.co2AbsorptionDelta,
      ),
      pollutantRemoval: this.toIndicatorChange(
        row.pollutantRemoval,
        row.pollutantRemovalDelta,
      ),
    })
  }

  private toIndicatorChange(
    current: number | null,
    delta: number | null,
  ): IndicatorChangeDto {
    return plainToInstance(IndicatorChangeDto, {
      current,
      forecast: current === null || delta === null ? null : current + delta,
      delta,
    })
  }

  private toSummaryDto(rows: ScenarioCellRow[]): ScenarioSummaryDto {
    return plainToInstance(ScenarioSummaryDto, {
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
    })
  }

  private sum(
    rows: ScenarioCellRow[],
    select: (row: ScenarioCellRow) => number,
  ): number {
    return rows.reduce((total, row) => total + select(row), 0)
  }
}
