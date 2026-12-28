import {
  Injectable,
  StreamableFile,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import type { ServerResponse } from 'node:http'
import { tap, type Observable } from 'rxjs'

@Injectable()
export class LoadAllCacheInterceptor implements NestInterceptor {
  private readonly cacheControl: string

  constructor(configService: ConfigService) {
    this.cacheControl = `private, max-age=${configService.get<number>('LOAD_ALL_CACHE_SECONDS')!}`
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse<ServerResponse>()

    return next.handle().pipe(
      tap((result: unknown) => {
        if (result instanceof StreamableFile) {
          response.setHeader('Cache-Control', this.cacheControl)
        }
      }),
    )
  }
}
