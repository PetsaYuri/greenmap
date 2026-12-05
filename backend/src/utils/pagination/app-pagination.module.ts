import { Global, Module } from '@nestjs/common'
import { AppPaginationInterceptor } from './app-pagination.interceptor.js'
import { AppPaginationMapper } from './app-pagination.mapper.js'

@Global()
@Module({
  providers: [AppPaginationMapper, AppPaginationInterceptor],
  exports: [AppPaginationMapper, AppPaginationInterceptor],
})
export class AppPaginationModule {}
