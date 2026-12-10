import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HttpAdapterHost } from '@nestjs/core'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNoContentResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { UserDto } from '../users/dto/user.dto.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AuthService } from './auth.service.js'
import { LoginRequestDto } from './dto/login-request.dto.js'
import { RegistrationRequestDto } from './dto/registration-request.dto.js'

@ApiTags('Auth')
@Controller('api/v1/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Post('registration')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new user and log them in' })
  @ApiAppResponse(UserDto, {
    status: HttpStatus.CREATED,
    description: 'The user was created',
  })
  @ApiBadRequestResponse({ description: 'Invalid email or password length' })
  @ApiConflictResponse({ description: 'The email is already taken' })
  async register(
    @Body() request: RegistrationRequestDto,
    @Res({ passthrough: true }) response: unknown,
  ): Promise<UserDto> {
    const { user, token } = await this.authService.register(request)
    this.setAuthCookie(response, token)

    return user
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log in' })
  @ApiAppResponse(UserDto, { description: 'The user is logged in' })
  @ApiUnauthorizedResponse({ description: 'Invalid email or password' })
  async login(
    @Body() request: LoginRequestDto,
    @Res({ passthrough: true }) response: unknown,
  ): Promise<UserDto> {
    const { user, token } = await this.authService.login(request)
    this.setAuthCookie(response, token)

    return user
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Log out' })
  @ApiNoContentResponse({ description: 'The cookie was removed' })
  logout(@Res({ passthrough: true }) response: unknown): void {
    this.httpAdapterHost.httpAdapter.clearCookie(
      response,
      this.configService.get<string>('AUTH_COOKIE_NAME')!,
    )
  }

  private setAuthCookie(response: unknown, token: string): void {
    this.httpAdapterHost.httpAdapter.setCookie(
      response,
      this.configService.get<string>('AUTH_COOKIE_NAME')!,
      token,
      {
        httpOnly: true,
        sameSite: 'lax',
        secure: String(this.configService.get('AUTH_COOKIE_SECURE')) === 'true',
        maxAge: Number(this.configService.get('JWT_EXPIRES_IN_SECONDS')),
      },
    )
  }
}
