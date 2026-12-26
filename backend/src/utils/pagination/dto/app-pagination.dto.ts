import { ApiProperty } from '@nestjs/swagger'
import type { AppPagination } from '../../../shared/interfaces/app-pagination.interface.js'

export class AppPaginationDto implements AppPagination {
  @ApiProperty({ type: Number, example: 0 })
  page: number

  @ApiProperty({ type: Number, example: 10 })
  size: number

  @ApiProperty({ type: Number, example: 505 })
  total: number
}
