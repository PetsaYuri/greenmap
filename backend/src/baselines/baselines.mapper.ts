import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { CROWN_SHARE_PARAM_KEYS } from '../utils/constants/crown-share-param-keys.js'
import { BaselineVersionEntity } from './baseline-version.entity.js'
import { BaselineVersionDto } from './dto/baseline-version.dto.js'
import { CurrentBaselineDto } from './dto/current-baseline.dto.js'
import type { ComputedBaseline } from './interfaces/computed-baseline.interface.js'

@Injectable()
export class BaselinesMapper {
  toDto(
    {
      baselineVersion: { id, cityId, createdAt, isCurrent },
      cells,
      buildings,
      recalculatedCells,
    }: ComputedBaseline,
    durationMs: number,
  ): BaselineVersionDto {
    return plainToInstance(BaselineVersionDto, {
      id,
      cityId,
      createdAt,
      isCurrent,
      cells,
      buildings,
      recalculatedCells,
      durationMs,
    })
  }

  toCurrentDto({ id, createdAt }: BaselineVersionEntity): CurrentBaselineDto {
    return plainToInstance(CurrentBaselineDto, { id, createdAt })
  }

  toCrownShares(
    paramsSnapshot: Record<string, number>,
  ): Record<string, number> {
    return Object.fromEntries(
      Object.entries(CROWN_SHARE_PARAM_KEYS).map(([greenType, paramKey]) => [
        greenType,
        paramsSnapshot[paramKey],
      ]),
    )
  }
}
