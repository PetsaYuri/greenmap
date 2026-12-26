import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { UserDto } from './dto/user.dto.js'
import { UserEntity } from './user.entity.js'

@Injectable()
export class UsersMapper {
  toDto({ id, email, role, createdAt }: UserEntity): UserDto {
    return plainToInstance(UserDto, { id, email, role, createdAt })
  }
}
