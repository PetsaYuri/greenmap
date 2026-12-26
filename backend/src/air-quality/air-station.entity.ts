import type { Point } from 'geojson'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity({ name: 'air_stations' })
export class AirStationEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'city_id', type: 'integer' })
  cityId: number

  @Column({ name: 'source_id', type: 'integer' })
  sourceId: number

  @Column({ type: 'text' })
  name: string

  @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
  location: Point
}
