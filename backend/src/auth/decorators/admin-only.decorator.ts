import { applyDecorators, UseGuards } from '@nestjs/common'
import { ApiForbiddenResponse, ApiUnauthorizedResponse } from '@nestjs/swagger'
import { AdminGuard } from '../guards/admin.guard.js'
import { JwtAuthGuard } from '../guards/jwt-auth.guard.js'

export function AdminOnly() {
  return applyDecorators(
    UseGuards(JwtAuthGuard, AdminGuard),
    ApiUnauthorizedResponse({ description: 'Not logged in' }),
    ApiForbiddenResponse({
      description: 'Insufficient role for this operation',
    }),
  )
}
