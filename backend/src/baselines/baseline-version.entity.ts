import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity({ name: 'baseline_version' })
export class BaselineVersionEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'city_id', type: 'integer' })
  cityId: number

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date

  @Column({ name: 'params_snapshot', type: 'jsonb' })
  paramsSnapshot: Record<string, number>

  @Column({ name: 'is_current', type: 'boolean' })
  isCurrent: boolean
}
