import type { MultiPolygon } from 'geojson'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { numericTransformer } from '../utils/database/transformers/numeric.transformer.js'
import { OsmType } from '../utils/osm/enums/osm-type.enum.js'
import { ContextCategory } from '../shared/enums/context-category.js'

@Entity({ name: 'context_object' })
export class ContextObjectEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'city_id', type: 'integer' })
  cityId: number

  @Column({ type: 'text' })
  category: ContextCategory

  @Column({ type: 'text' })
  kind: string

  @Column({ name: 'osm_type', type: 'text' })
  osmType: OsmType

  @Column({
    name: 'osm_id',
    type: 'bigint',
    transformer: numericTransformer,
  })
  osmId: number

  @Column({
    name: 'area_boundary',
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  areaBoundary: MultiPolygon
}
