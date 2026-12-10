import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { UserEntity } from '../users/user.entity.js'
import { UsersMapper } from '../users/users.mapper.js'
import { UsersService } from '../users/users.service.js'
import { LoginRequestDto } from './dto/login-request.dto.js'
import { RegistrationRequestDto } from './dto/registration-request.dto.js'
import type { AuthSession } from './interfaces/auth-session.interface.js'
import type { JwtPayload } from './interfaces/jwt-payload.interface.js'

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly usersMapper: UsersMapper,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register({
    email,
    password,
  }: RegistrationRequestDto): Promise<AuthSession> {
    this.checkPasswordLength(password)

    return this.createSession(await this.usersService.create(email, password))
  }

  async login({ email, password }: LoginRequestDto): Promise<AuthSession> {
    const user = await this.usersService.findByCredentials(email, password)

    if (!user) {
      throw new UnauthorizedException('Invalid email or password')
    }

    return this.createSession(user)
  }

  private checkPasswordLength(password: string): void {
    const minLength = Number(this.configService.get('PASSWORD_MIN_LENGTH'))
    const maxLength = Number(this.configService.get('PASSWORD_MAX_LENGTH'))

    if (password.length < minLength || password.length > maxLength) {
      throw new BadRequestException(
        `The password must have from ${minLength} to ${maxLength} characters`,
      )
    }
  }

  private async createSession(user: UserEntity): Promise<AuthSession> {
    const payload: JwtPayload = { sub: user.id }

    return {
      user: this.usersMapper.toDto(user),
      token: await this.jwtService.signAsync(payload),
    }
  }
}
