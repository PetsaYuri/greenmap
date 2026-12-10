import {
  ForbiddenException,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common'
import { UserRole } from '../../shared/enums/user-role.js'
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface.js'

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { userRole } = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>()

    if (userRole !== UserRole.ADMIN) {
      throw new ForbiddenException('Insufficient role for this operation')
    }

    return true
  }
}
