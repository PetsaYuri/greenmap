import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { ObservationStatus } from '../../shared/enums/observation-status.js'
import { OrganismGroup } from '../../shared/enums/organism-group.js'
import { LichenSpeciesDto } from './lichen-species.dto.js'
import { TreeSpeciesDto } from './tree-species.dto.js'

export class ObservationDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: Number, example: 22.2963 })
  longitude: number

  @ApiProperty({ type: Number, example: 48.6148 })
  latitude: number

  @Expose({ name: 'accuracy_meters', toPlainOnly: true })
  @ApiProperty({ name: 'accuracy_meters', type: Number, example: 8 })
  accuracyMeters: number

  @Expose({ name: 'observed_on', toPlainOnly: true })
  @ApiProperty({ name: 'observed_on', type: String, format: 'date' })
  observedOn: string

  @Expose({ name: 'tree_species', toPlainOnly: true })
  @ApiProperty({ name: 'tree_species', type: TreeSpeciesDto })
  @Type(() => TreeSpeciesDto)
  treeSpecies: TreeSpeciesDto

  @Expose({ name: 'trunk_girth_cm', toPlainOnly: true })
  @ApiProperty({ name: 'trunk_girth_cm', type: Number, example: 120 })
  trunkGirthCm: number

  @Expose({ name: 'organism_group', toPlainOnly: true })
  @ApiProperty({
    name: 'organism_group',
    enum: OrganismGroup,
    enumName: 'OrganismGroup',
  })
  organismGroup: OrganismGroup

  @Expose({ name: 'lichen_species', toPlainOnly: true })
  @ApiProperty({
    name: 'lichen_species',
    type: LichenSpeciesDto,
    isArray: true,
  })
  @Type(() => LichenSpeciesDto)
  lichenSpecies: LichenSpeciesDto[]

  @Expose({ name: 'moss_squares', toPlainOnly: true })
  @ApiProperty({ name: 'moss_squares', type: Number, nullable: true })
  mossSquares: number | null

  @ApiProperty({ enum: ObservationStatus, enumName: 'ObservationStatus' })
  status: ObservationStatus

  @Expose({ name: 'is_near_border', toPlainOnly: true })
  @ApiProperty({
    name: 'is_near_border',
    type: Boolean,
    description: 'The cell border is closer than the location accuracy',
  })
  isNearBorder: boolean

  @Expose({ name: 'is_possible_duplicate', toPlainOnly: true })
  @ApiProperty({ name: 'is_possible_duplicate', type: Boolean })
  isPossibleDuplicate: boolean

  @Expose({ name: 'created_at', toPlainOnly: true })
  @ApiProperty({ name: 'created_at', type: String, format: 'date-time' })
  createdAt: Date
}
