import {
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
  type OnApplicationBootstrap,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { hash, verify } from 'argon2'
import { createHash, randomUUID } from 'node:crypto'
import { MoreThan, Repository } from 'typeorm'
import { UserRole } from '../shared/enums/user-role.js'
import { MILLISECONDS_PER_SECOND } from '../utils/constants/milliseconds-per-second.js'
import { UserDto } from './dto/user.dto.js'
import { UserEntity } from './user.entity.js'
import { UsersMapper } from './users.mapper.js'

@Injectable()
export class UsersService implements OnApplicationBootstrap {
  private readonly logger = new Logger(UsersService.name)

  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly usersMapper: UsersMapper,
    private readonly configService: ConfigService,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    await this.createAdminAccountIfMissing()
  }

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

  async create(
    email: string,
    password: string,
    role: UserRole = UserRole.USER,
  ): Promise<UserEntity> {
    if (await this.findByEmail(email)) {
      throw new ConflictException('A user with this email already exists')
    }

    const user = this.userRepository.create({
      email,
      password: await hash(password),
      role,
      refreshToken: this.hashRefreshToken(randomUUID()),
      refreshTokenExpiresAt: new Date(),
    })

    return this.userRepository.save(user)
  }

  async createRefreshToken(id: number): Promise<string> {
    const refreshToken = randomUUID()
    const lifetimeSeconds = Number(
      this.configService.get('REFRESH_TOKEN_EXPIRES_IN_SECONDS'),
    )

    await this.userRepository.update(id, {
      refreshToken: this.hashRefreshToken(refreshToken),
      refreshTokenExpiresAt: new Date(
        Date.now() + lifetimeSeconds * MILLISECONDS_PER_SECOND,
      ),
    })

    return refreshToken
  }

  findByRefreshToken(refreshToken: string): Promise<UserEntity | null> {
    return this.userRepository.findOneBy({
      refreshToken: this.hashRefreshToken(refreshToken),
      refreshTokenExpiresAt: MoreThan(new Date()),
    })
  }

  async expireRefreshToken(refreshToken: string): Promise<void> {
    await this.userRepository.update(
      { refreshToken: this.hashRefreshToken(refreshToken) },
      { refreshTokenExpiresAt: new Date() },
    )
  }

  private async createAdminAccountIfMissing(): Promise<void> {
    if (await this.userRepository.existsBy({ role: UserRole.ADMIN })) {
      return
    }

    const email = this.configService.get<string>('ADMIN_EMAIL')!.toLowerCase()
    if (await this.findByEmail(email)) {
      throw new Error(
        'Cannot create the admin account: a regular user already has the ADMIN_EMAIL',
      )
    }

    await this.create(
      email,
      this.configService.get<string>('ADMIN_PASSWORD')!,
      UserRole.ADMIN,
    )

    this.logger.log('The admin account was created')
  }

  private findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOneBy({ email })
  }

  private hashRefreshToken(refreshToken: string): string {
    return createHash('sha256').update(refreshToken).digest('hex')
  }
}
