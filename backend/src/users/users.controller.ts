import { Controller, Get, Req, UseGuards } from '@nestjs/common'
import { ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { UserDto } from './dto/user.dto.js'
import { UsersService } from './users.service.js'

@ApiTags('Users')
@Controller('api/v1/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get the profile of the logged in user' })
  @ApiAppResponse(UserDto)
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  getProfile(@Req() request: AuthenticatedRequest): Promise<UserDto> {
    return this.usersService.getProfile(request.userId)
  }
}
