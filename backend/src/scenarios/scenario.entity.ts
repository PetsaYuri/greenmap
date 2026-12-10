import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import type { ScenarioCalculation } from '../shared/interfaces/scenario-calculation.interface.js'
import type { ScenarioPlanting } from '../shared/interfaces/scenario-planting.interface.js'

@Entity({ name: 'scenarios' })
export class ScenarioEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'user_id', type: 'integer' })
  userId: number

  @Column({ name: 'baseline_version_id', type: 'integer' })
  baselineVersionId: number

  @Column({ type: 'text' })
  name: string

  @Column({ type: 'jsonb' })
  plantings: ScenarioPlanting[]

  @Column({ type: 'jsonb' })
  forecast: ScenarioCalculation

  @Column({ name: 'is_published', type: 'boolean', default: false })
  isPublished: boolean

  @Column({
    name: 'public_code',
    type: 'uuid',
    default: () => 'gen_random_uuid()',
  })
  publicCode: string

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date
}
