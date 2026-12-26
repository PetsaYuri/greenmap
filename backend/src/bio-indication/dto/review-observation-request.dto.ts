import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Transform, Type } from 'class-transformer'
import {
  ArrayUnique,
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator'
import { SURVEY_GRID_SQUARES } from '../../shared/constants/survey-grid-squares.js'
import { ObservationStatus } from '../../shared/enums/observation-status.js'
import { LichenSpeciesDto } from './lichen-species.dto.js'

const REVIEW_STATUSES = [
  ObservationStatus.CONFIRMED,
  ObservationStatus.REJECTED,
]

export class ReviewObservationRequestDto {
  @ApiProperty({ enum: REVIEW_STATUSES })
  @IsIn(REVIEW_STATUSES)
  status: ObservationStatus

  @Expose({ name: 'rejection_reason', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'rejection_reason',
    type: String,
    description: 'Required to reject',
    example: 'The tree is not visible on the photos',
  })
  @ValidateIf(
    ({ status }: ReviewObservationRequestDto) =>
      status === ObservationStatus.REJECTED,
  )
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  rejectionReason?: string

  @Expose({ name: 'tree_species_id', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'tree_species_id',
    type: Number,
    description: 'Corrected tree species, used when confirming',
  })
  @IsOptional()
  @IsInt()
  @IsPositive()
  treeSpeciesId?: number

  @Expose({ name: 'lichen_species', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'lichen_species',
    type: LichenSpeciesDto,
    isArray: true,
    description: 'Corrected lichen species, used when confirming lichens',
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique((species: LichenSpeciesDto) => species?.name)
  @ValidateNested({ each: true })
  @Type(() => LichenSpeciesDto)
  lichenSpecies?: LichenSpeciesDto[]

  @Expose({ name: 'moss_squares', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'moss_squares',
    type: Number,
    minimum: 0,
    maximum: SURVEY_GRID_SQUARES,
    description: 'Corrected moss squares, used when confirming mosses',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(SURVEY_GRID_SQUARES)
  mossSquares?: number
}
