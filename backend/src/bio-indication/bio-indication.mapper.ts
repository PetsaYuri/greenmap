import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { BioObservationEntity } from './bio-observation.entity.js'
import { ObservationDto } from './dto/observation.dto.js'
import { ReviewObservationDto } from './dto/review-observation.dto.js'
import { TreeSpeciesDto } from './dto/tree-species.dto.js'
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
