import type { MultiPolygon } from 'geojson'
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  VersionColumn,
} from 'typeorm'
import { numericTransformer } from '../utils/database/transformers/numeric.transformer.js'
import { OsmType } from '../utils/osm/enums/osm-type.enum.js'
import { AgeCategory } from '../shared/enums/age-category.js'
import { GreenType } from '../shared/enums/green-type.js'
import { GreenAreaSource } from './enums/green-area-source.enum.js'

@Entity({ name: 'green_area' })
export class GreenAreaEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'city_id', type: 'integer' })
  cityId: number

  @Column({ name: 'osm_type', type: 'text', nullable: true })
  osmType: OsmType | null

  @Column({
    name: 'osm_id',
    type: 'bigint',
    nullable: true,
    transformer: numericTransformer,
  })
  osmId: number | null

  @Column({ type: 'text' })
  name: string

  @Column({ type: 'text' })
  type: GreenType

  @Column({
    name: 'crown_share',
    type: 'numeric',
    precision: 3,
    scale: 2,
    nullable: true,
    transformer: numericTransformer,
  })
  crownShare: number | null

  @Column({ type: 'text', default: AgeCategory.MATURE })
  age: AgeCategory

  @Column({ type: 'text' })
  source: GreenAreaSource

  @Column({
    name: 'area_boundary',
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  areaBoundary: MultiPolygon

  @VersionColumn()
  version: number

  @UpdateDateColumn({ name: 'changed_at', type: 'timestamptz' })
  changedAt: Date

  @Column({ name: 'valid_to', type: 'timestamptz', nullable: true })
  validTo: Date | null
}
