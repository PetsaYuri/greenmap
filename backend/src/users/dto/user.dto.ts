import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { UserRole } from '../../shared/enums/user-role.js'

export class UserDto {
  @ApiProperty({ type: Number, example: 1 })
  id: number

  @ApiProperty({ type: String, format: 'email', example: 'user@example.com' })
  email: string

  @ApiProperty({ enum: UserRole, example: UserRole.USER })
  role: UserRole

  @Expose({ name: 'created_at', toPlainOnly: true })
  @ApiProperty({ name: 'created_at', type: String, format: 'date-time' })
  createdAt: Date
}
