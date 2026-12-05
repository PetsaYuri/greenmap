import { applyDecorators, HttpStatus, type Type } from '@nestjs/common'
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger'
import { AppPaginationDto } from '../pagination/dto/app-pagination.dto.js'
import type { ApiAppResponseOptions } from './interfaces/api-app-response-options.interface.js'

export function ApiAppResponse(
  model: Type<unknown>,
  {
    status = HttpStatus.OK,
    description,
    isArray = false,
    paginated = false,
  }: ApiAppResponseOptions = {},
) {
  const dataSchema = { $ref: getSchemaPath(model) }

  return applyDecorators(
    ApiExtraModels(AppPaginationDto, model),
    ApiResponse({
      status,
      description,
      schema: {
        type: 'object',
        required: ['data', 'pagination'],
        properties: {
          data: isArray ? { type: 'array', items: dataSchema } : dataSchema,
          pagination: paginated
            ? { $ref: getSchemaPath(AppPaginationDto) }
            : { type: 'object', nullable: true, example: null },
        },
      },
    }),
  )
}
