import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { AppPaginationQueryDto } from './dto/app-pagination-query.dto.js'
import { AppPaginationDto } from './dto/app-pagination.dto.js'

@Injectable()
export class AppPaginationMapper {
  toPagination(
    { page, size }: AppPaginationQueryDto,
    total: number,
  ): AppPaginationDto {
    return plainToInstance(AppPaginationDto, { page, size, total })
  }
}
