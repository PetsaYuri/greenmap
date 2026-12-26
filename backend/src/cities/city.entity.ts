import type { MultiPolygon } from 'geojson'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity({ name: 'city' })
export class CityEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ type: 'text', unique: true })
  name: string

  @Column({
    name: 'area_boundary',
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  areaBoundary: MultiPolygon
}
