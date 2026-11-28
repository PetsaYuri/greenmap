import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity({ name: 'model_params' })
export class ModelParam {
  @PrimaryColumn({ type: 'varchar', length: 64 })
  key: string

  @Column({ type: 'double precision' })
  value: number

  @Column({ name: 'min_value', type: 'double precision', nullable: true })
  minValue: number | null

  @Column({ name: 'max_value', type: 'double precision', nullable: true })
  maxValue: number | null

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string | null
}
