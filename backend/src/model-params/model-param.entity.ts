import { Expose } from 'class-transformer'
import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity({ name: 'model_params' })
export class ModelParam {
  @PrimaryColumn({ type: 'varchar', length: 64 })
  key: string

  @Column({ type: 'double precision' })
  value: number

  @Expose({ name: 'min_value', toPlainOnly: true })
  @Column({ name: 'min_value', type: 'double precision', nullable: true })
  minValue: number | null

  @Expose({ name: 'max_value', toPlainOnly: true })
  @Column({ name: 'max_value', type: 'double precision', nullable: true })
  maxValue: number | null

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string | null
}
