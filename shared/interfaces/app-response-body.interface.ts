import type { AppPagination } from './app-pagination.interface.js'

export interface AppResponseBody<T> {
  data: T
  pagination: AppPagination | null
}
