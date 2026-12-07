import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { CROWN_SHARE_PARAM_KEYS } from '../utils/constants/crown-share-param-keys.js'
import { BaselineVersionEntity } from './baseline-version.entity.js'
import { BaselineVersionDto } from './dto/baseline-version.dto.js'

@Injectable()
export class BaselinesMapper {
  toDto(
    { id, cityId, createdAt, isCurrent }: BaselineVersionEntity,
    cells: number,
    buildings: number,
  ): BaselineVersionDto {
    return plainToInstance(BaselineVersionDto, {
      id,
      cityId,
      createdAt,
      isCurrent,
      cells,
      buildings,
    })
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
