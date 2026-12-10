import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
  type CookieSerializeOptions,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { UserEntity } from '../users/user.entity.js'
import { UsersMapper } from '../users/users.mapper.js'
import { UsersService } from '../users/users.service.js'
import { LoginRequestDto } from './dto/login-request.dto.js'
import { RegistrationRequestDto } from './dto/registration-request.dto.js'
import type { AuthCookie } from './interfaces/auth-cookie.interface.js'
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

  async refresh(cookies: Record<string, string>): Promise<AuthSession> {
    const refreshToken = this.getRefreshToken(cookies)
    const user = refreshToken
      ? await this.usersService.findByRefreshToken(refreshToken)
      : null

    if (!user) {
      throw new UnauthorizedException('Log in first')
    }

    return this.createSession(user)
  }

  async logout(cookies: Record<string, string>): Promise<AuthCookie[]> {
    const refreshToken = this.getRefreshToken(cookies)

    if (refreshToken) {
      await this.usersService.expireRefreshToken(refreshToken)
    }

    return this.createCookies('', '')
  }

  private getRefreshToken(cookies: Record<string, string>): string | undefined {
    return cookies[this.configService.get<string>('REFRESH_COOKIE_NAME')!]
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
    const payload: JwtPayload = { sub: user.id, role: user.role }
    const accessToken = await this.jwtService.signAsync(payload)
    const refreshToken = await this.usersService.createRefreshToken(user.id)

    return {
      user: this.usersMapper.toDto(user),
      cookies: this.createCookies(accessToken, refreshToken),
    }
  }

  private createCookies(
    accessToken: string,
    refreshToken: string,
  ): AuthCookie[] {
    const options: CookieSerializeOptions = {
      httpOnly: true,
      sameSite: 'lax',
      secure: String(this.configService.get('AUTH_COOKIE_SECURE')) === 'true',
    }

    return [
      {
        name: this.configService.get<string>('AUTH_COOKIE_NAME')!,
        value: accessToken,
        options: {
          ...options,
          maxAge: accessToken
            ? Number(this.configService.get('JWT_EXPIRES_IN_SECONDS'))
            : 0,
        },
      },
      {
        name: this.configService.get<string>('REFRESH_COOKIE_NAME')!,
        value: refreshToken,
        options: {
          ...options,
          path: this.configService.get<string>('REFRESH_COOKIE_PATH'),
          maxAge: refreshToken
            ? Number(this.configService.get('REFRESH_TOKEN_EXPIRES_IN_SECONDS'))
            : 0,
        },
      },
    ]
  }
}
