import {
  Body,
  Controller,
  Cookies,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common'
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
import type { AuthCookie } from './interfaces/auth-cookie.interface.js'

@ApiTags('Auth')
@Controller('api/v1/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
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
    const { user, cookies } = await this.authService.register(request)
    this.setCookies(response, cookies)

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
    const { user, cookies } = await this.authService.login(request)
    this.setCookies(response, cookies)

    return user
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get new tokens with the refresh token' })
  @ApiAppResponse(UserDto, { description: 'New tokens were issued' })
  @ApiUnauthorizedResponse({
    description: 'The refresh token is missing, expired or already used',
  })
  async refresh(
    @Cookies() requestCookies: Record<string, string>,
    @Res({ passthrough: true }) response: unknown,
  ): Promise<UserDto> {
    const { user, cookies } = await this.authService.refresh(requestCookies)
    this.setCookies(response, cookies)

    return user
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Log out' })
  @ApiNoContentResponse({
    description: 'The refresh token was cancelled and the cookies were removed',
  })
  async logout(
    @Cookies() requestCookies: Record<string, string>,
    @Res({ passthrough: true }) response: unknown,
  ): Promise<void> {
    this.setCookies(response, await this.authService.logout(requestCookies))
  }

  private setCookies(response: unknown, cookies: AuthCookie[]): void {
    for (const { name, value, options } of cookies) {
      this.httpAdapterHost.httpAdapter.setCookie(response, name, value, options)
    }
  }
}
