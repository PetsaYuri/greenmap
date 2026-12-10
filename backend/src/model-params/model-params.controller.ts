import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { ReadModelParamDto } from './dto/read-model-param.dto.js'
import { UpdateModelParamDto } from './dto/update-model-param.dto.js'
import { ModelParam } from './model-param.entity.js'
import { ModelParamsService } from './model-params.service.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'

@ApiTags('Model parameters')
@Controller('api/v1/model-params')
export class ModelParamsController {
  constructor(private readonly modelParamsService: ModelParamsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all model parameters' })
  @ApiAppResponse(ReadModelParamDto, { isArray: true, paginated: true })
  findAll(
    @Query() paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ReadModelParamDto[]>> {
    return this.modelParamsService.findAll(paginationQuery)
  }

  @Get(':key')
  @ApiOperation({ summary: 'Get a model parameter by key' })
  @ApiParam({ name: 'key', example: 'crown_share.park' })
  @ApiAppResponse(ReadModelParamDto)
  @ApiNotFoundResponse({ description: 'Model parameter not found' })
  findByKey(@Param('key') key: string): Promise<ReadModelParamDto> {
    return this.modelParamsService.findByKey(key)
  }

  @Patch(':key')
  @AdminOnly()
  @ApiOperation({ summary: 'Update a model parameter' })
  @ApiParam({ name: 'key', example: 'crown_share.park' })
  @ApiAppResponse(ModelParam)
  @ApiBadRequestResponse({ description: 'Invalid values or range' })
  @ApiNotFoundResponse({ description: 'Model parameter not found' })
  update(
    @Param('key') key: string,
    @Body() changes: UpdateModelParamDto,
  ): Promise<ModelParam> {
    return this.modelParamsService.update(key, changes)
  }
}
