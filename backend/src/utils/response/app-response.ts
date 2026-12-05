import { AppPaginationDto } from '../pagination/dto/app-pagination.dto.js'

export class AppResponse<T> {
  data: T
  pagination: AppPaginationDto | null

  constructor(data: T, pagination: AppPaginationDto | null = null) {
    this.data = data
    this.pagination = pagination
  }
}
