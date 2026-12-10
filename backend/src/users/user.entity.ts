import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { UserRole } from '../shared/enums/user-role.js'

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ type: 'text' })
  email: string

  @Column({ type: 'text' })
  password: string

  @Column({ type: 'text', default: UserRole.USER })
  role: UserRole

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date

  @Column({ name: 'refresh_token', type: 'text', unique: true })
  refreshToken: string

  @Column({ name: 'refresh_token_expires_at', type: 'timestamptz' })
  refreshTokenExpiresAt: Date
}
