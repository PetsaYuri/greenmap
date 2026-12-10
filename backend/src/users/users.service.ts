import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { hash, verify } from 'argon2'
import { Repository } from 'typeorm'
import { UserDto } from './dto/user.dto.js'
import { UserEntity } from './user.entity.js'
import { UsersMapper } from './users.mapper.js'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly usersMapper: UsersMapper,
  ) {}

  async getProfile(id: number): Promise<UserDto> {
    const user = await this.userRepository.findOneBy({ id })

    if (!user) {
      throw new UnauthorizedException('Log in first')
    }

    return this.usersMapper.toDto(user)
  }

  async findByCredentials(
    email: string,
    password: string,
  ): Promise<UserEntity | null> {
    const user = await this.findByEmail(email)

    return user && (await verify(user.password, password)) ? user : null
  }

  async create(email: string, password: string): Promise<UserEntity> {
    if (await this.findByEmail(email)) {
      throw new ConflictException('A user with this email already exists')
    }

    const user = this.userRepository.create({
      email,
      password: await hash(password),
    })

    return this.userRepository.save(user)
  }

  private findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOneBy({ email })
  }
}
