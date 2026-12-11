import type { Point } from 'geojson'
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { ObservationStatus } from '../shared/enums/observation-status.js'
import type { OrganismGroup } from '../shared/enums/organism-group.js'
import type { LichenSpecies } from './interfaces/lichen-species.interface.js'
import type { ObservationVersion } from './interfaces/observation-version.interface.js'
import { TreeSpeciesEntity } from './tree-species.entity.js'

@Entity({ name: 'bio_observations' })
export class BioObservationEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'user_id', type: 'integer' })
  userId: number

  @Column({ name: 'city_id', type: 'integer' })
  cityId: number

  @Column({ name: 'tree_species_id', type: 'integer' })
  treeSpeciesId: number

  @ManyToOne(() => TreeSpeciesEntity)
  @JoinColumn({ name: 'tree_species_id' })
  treeSpecies?: TreeSpeciesEntity

  @Column({ name: 'trunk_girth_cm', type: 'integer' })
  trunkGirthCm: number

  @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
  location: Point

  @Column({ name: 'accuracy_meters', type: 'double precision' })
  accuracyMeters: number

  @Column({ name: 'observed_on', type: 'date' })
  observedOn: string

  @Column({ name: 'organism_group', type: 'text' })
  organismGroup: OrganismGroup

  @Column({ name: 'lichen_species', type: 'jsonb' })
  lichenSpecies: LichenSpecies[]

  @Column({ name: 'moss_squares', type: 'integer', nullable: true })
  mossSquares: number | null

  @Column({ type: 'text', default: ObservationStatus.NEW })
  status: ObservationStatus

  @Column({ type: 'text', array: true, select: false })
  photos: string[]

  @Column({ name: 'rejection_reason', type: 'text', default: '' })
  rejectionReason: string

  @Column({ name: 'previous_versions', type: 'jsonb', default: [] })
  previousVersions: ObservationVersion[]

  @Column({ name: 'is_near_border', type: 'boolean' })
  isNearBorder: boolean

  @Column({ name: 'is_possible_duplicate', type: 'boolean' })
  isPossibleDuplicate: boolean

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date
}
