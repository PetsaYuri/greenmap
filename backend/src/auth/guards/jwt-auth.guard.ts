import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { getRequestCookie } from '@nestjs/core/helpers/cookies/request-cookies.js'
import { JwtService } from '@nestjs/jwt'
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface.js'
import type { JwtPayload } from '../interfaces/jwt-payload.interface.js'

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    const token = getRequestCookie(
      request,
      this.configService.get<string>('AUTH_COOKIE_NAME')!,
    )

    if (!token) {
      throw new UnauthorizedException('Log in first')
    }

    try {
      const { sub, role } = await this.jwtService.verifyAsync<JwtPayload>(token)
      request.userId = sub
      request.userRole = role
    } catch {
      throw new UnauthorizedException('Log in first')
    }

    return true
  }
}
