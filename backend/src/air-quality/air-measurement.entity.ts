import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity({ name: 'air_measurements' })
export class AirMeasurementEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'station_id', type: 'integer' })
  stationId: number

  @Column({ name: 'measured_at', type: 'timestamptz' })
  measuredAt: Date

  @Column({ type: 'double precision', nullable: true })
  pm1: number | null

  @Column({ type: 'double precision', nullable: true })
  pm25: number | null

  @Column({ type: 'double precision', nullable: true })
  pm10: number | null
}
