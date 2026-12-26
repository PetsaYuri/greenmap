import type { MultiPolygon, Polygon } from 'geojson'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { CellIndicatorEntity } from './cell-indicator.entity.js'

@Entity({ name: 'cell' })
export class CellEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'city_id', type: 'integer' })
  cityId: number

  @Column({ name: 'inspire_code', type: 'text' })
  inspireCode: string

  @Column({
    name: 'cell_boundary',
    type: 'geometry',
    spatialFeatureType: 'Polygon',
    srid: 3035,
  })
  cellBoundary: Polygon

  @Column({
    name: 'area_boundary',
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  areaBoundary: MultiPolygon

  @Column({
    name: 'area_square_meters',
    type: 'double precision',
    insert: false,
    update: false,
  })
  areaSquareMeters: number

  indicator?: CellIndicatorEntity
}
