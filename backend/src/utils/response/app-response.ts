import type { AppResponseBody } from '../../shared/interfaces/app-response-body.interface.js'
import { AppPaginationDto } from '../pagination/dto/app-pagination.dto.js'

export class AppResponse<T> implements AppResponseBody<T> {
  data: T
  pagination: AppPaginationDto | null

  constructor(data: T, pagination: AppPaginationDto | null = null) {
    this.data = data
    this.pagination = pagination
  }
}
