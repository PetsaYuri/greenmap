import type { MultiPolygon } from 'geojson'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { numericTransformer } from '../utils/database/transformers/numeric.transformer.js'
import { OsmType } from '../utils/osm/enums/osm-type.enum.js'

@Entity({ name: 'building' })
export class BuildingEntity {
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

  @Column({
    name: 'area_boundary',
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  areaBoundary: MultiPolygon
}
