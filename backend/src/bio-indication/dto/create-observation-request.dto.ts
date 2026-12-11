import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsEnum,
  IsInt,
  IsISO8601,
  IsLatitude,
  IsLongitude,
  IsPositive,
  Matches,
  Max,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator'
import { MAX_OBSERVATION_PHOTOS } from '../../shared/constants/max-observation-photos.js'
import { SURVEY_GRID_SQUARES } from '../../shared/constants/survey-grid-squares.js'
import { OrganismGroup } from '../../shared/enums/organism-group.js'
import { LichenSpeciesDto } from './lichen-species.dto.js'

export class CreateObservationRequestDto {
  @ApiProperty({
    type: String,
    isArray: true,
    description: 'JPEG photos of the tree as data URLs',
    example: ['data:image/jpeg;base64,/9j/4AAQSkZJRg=='],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(MAX_OBSERVATION_PHOTOS)
  @Matches(/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/, { each: true })
  photos: string[]

  @ApiProperty({ type: Number, example: 22.2963 })
  @IsLongitude()
  longitude: number

  @ApiProperty({ type: Number, example: 48.6148 })
  @IsLatitude()
  latitude: number

  @Expose({ name: 'accuracy_meters', toClassOnly: true })
  @ApiProperty({
    name: 'accuracy_meters',
    type: Number,
    description:
      'Accuracy of the location, its limit is set by BIO_MAX_LOCATION_ACCURACY_METERS',
    example: 8,
  })
  @IsPositive()
  accuracyMeters: number

  @Expose({ name: 'observed_on', toClassOnly: true })
  @ApiProperty({
    name: 'observed_on',
    type: String,
    format: 'date',
    example: '2026-12-11',
  })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsISO8601({ strict: true })
  observedOn: string

  @Expose({ name: 'tree_species_id', toClassOnly: true })
  @ApiProperty({ name: 'tree_species_id', type: Number, example: 1 })
  @IsInt()
  @IsPositive()
  treeSpeciesId: number

  @Expose({ name: 'trunk_girth_cm', toClassOnly: true })
  @ApiProperty({ name: 'trunk_girth_cm', type: Number, example: 120 })
  @IsInt()
  @IsPositive()
  trunkGirthCm: number

  @Expose({ name: 'organism_group', toClassOnly: true })
  @ApiProperty({
    name: 'organism_group',
    enum: OrganismGroup,
    enumName: 'OrganismGroup',
  })
  @IsEnum(OrganismGroup)
  organismGroup: OrganismGroup

  @Expose({ name: 'lichen_species', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'lichen_species',
    type: LichenSpeciesDto,
    isArray: true,
    description: 'Required for lichens; empty when none were found',
  })
  @ValidateIf(
    ({ organismGroup }: CreateObservationRequestDto) =>
      organismGroup === OrganismGroup.LICHENS,
  )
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
    description: 'Required for mosses: grid squares with mosses',
    example: 12,
  })
  @ValidateIf(
    ({ organismGroup }: CreateObservationRequestDto) =>
      organismGroup === OrganismGroup.MOSSES,
  )
  @IsInt()
  @Min(0)
  @Max(SURVEY_GRID_SQUARES)
  mossSquares?: number
}
