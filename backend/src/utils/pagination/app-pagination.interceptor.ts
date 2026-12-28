import {
  Injectable,
  StreamableFile,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { map, type Observable } from 'rxjs'
import { AppResponse } from '../response/app-response.js'

@Injectable()
export class AppPaginationInterceptor implements NestInterceptor {
  private readonly excludedPaths: string[]

  constructor(configService: ConfigService) {
    this.excludedPaths = configService
      .get<string>('APP_PAGINATION_EXCLUDED_PATHS')!
      .split(',')
      .map((path) => path.trim())
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const { url } = context.switchToHttp().getRequest<{ url: string }>()
    const [path] = url.split('?')

    return next.handle().pipe(
      map((result: unknown) => {
        if (
          this.excludedPaths.includes(path) ||
          result instanceof AppResponse ||
          result instanceof StreamableFile
        ) {
          return result
        }

        return new AppResponse(result)
      }),
    )
  }
}
