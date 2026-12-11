import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { BarkGroup } from '../shared/enums/bark-group.js'
import { OrganismGroup } from '../shared/enums/organism-group.js'
import type { BioObservationEntity } from './bio-observation.entity.js'
import { BioCellsDto } from './dto/bio-cells.dto.js'
import { ObservationDto } from './dto/observation.dto.js'
import { ReviewObservationDto } from './dto/review-observation.dto.js'
import { TreeSpeciesDto } from './dto/tree-species.dto.js'
import type { CellBioIndicator } from './interfaces/cell-bio-indicator.interface.js'
import type { TreeSpeciesEntity } from './tree-species.entity.js'

@Injectable()
export class BioIndicationMapper {
  toTreeSpeciesDto({
    id,
    nameUk,
    nameLatin,
    barkGroup,
  }: TreeSpeciesEntity): TreeSpeciesDto {
    return plainToInstance(TreeSpeciesDto, {
      id,
      nameUk,
      nameLatin,
      barkGroup,
    })
  }

  toBioCellsDto(
    barkGroup: BarkGroup,
    minTrees: number,
    indicators: CellBioIndicator[],
  ): BioCellsDto {
    const cellIds = [...new Set(indicators.map(({ cellId }) => cellId))]

    return plainToInstance(BioCellsDto, {
      barkGroup,
      minTrees,
      cells: cellIds.map((id) => {
        const toValue = (organismGroup: OrganismGroup) => {
          const indicator = indicators.find(
            (item) =>
              item.cellId === id && item.organismGroup === organismGroup,
          )

          return indicator
            ? {
                value:
                  indicator.treeCount >= minTrees ? indicator.median : null,
                treeCount: indicator.treeCount,
              }
            : null
        }

        return {
          id,
          lichens: toValue(OrganismGroup.LICHENS),
          mosses: toValue(OrganismGroup.MOSSES),
        }
      }),
    })
  }

  toReviewObservationDto(
    observation: BioObservationEntity,
  ): ReviewObservationDto {
    return plainToInstance(ReviewObservationDto, {
      ...this.toObservationDto(observation),
      photos: observation.photos,
    })
  }

  toObservationDto({
    id,
    location,
    accuracyMeters,
    observedOn,
    treeSpecies,
    trunkGirthCm,
    organismGroup,
    lichenSpecies,
    mossSquares,
    status,
    isNearBorder,
    isPossibleDuplicate,
    createdAt,
  }: BioObservationEntity): ObservationDto {
    const [longitude, latitude] = location.coordinates

    return plainToInstance(ObservationDto, {
      id,
      longitude,
      latitude,
      accuracyMeters,
      observedOn,
      treeSpecies: this.toTreeSpeciesDto(treeSpecies!),
      trunkGirthCm,
      organismGroup,
      lichenSpecies,
      mossSquares,
      status,
      isNearBorder,
      isPossibleDuplicate,
      createdAt,
    })
  }
}
