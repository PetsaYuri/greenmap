import {
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Res,
  StreamableFile,
  UseInterceptors,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'
import { LoadAllCacheInterceptor } from '../utils/response/load-all-cache.interceptor.js'
import { ContextObjectsService } from './context-objects.service.js'
import { ContextObjectCollectionDto } from './dto/context-object-collection.dto.js'
import { ContextObjectFeatureDto } from './dto/context-object-feature.dto.js'
import { ContextObjectImportDto } from './dto/context-object-import.dto.js'
import { ContextObjectsQueryDto } from './dto/context-objects-query.dto.js'

@ApiTags('Context objects')
@Controller('api/v1/context-objects')
export class ContextObjectsController {
  constructor(
    private readonly contextObjectsService: ContextObjectsService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get context objects, filtered by city and category',
  })
  @ApiAppResponse(ContextObjectCollectionDto, { paginated: true })
  @ApiBadRequestResponse({
    description: 'Invalid city_id, category, page, size or load_all',
  })
  @UseInterceptors(LoadAllCacheInterceptor)
  findAll(
    @Query() contextObjectsQuery: ContextObjectsQueryDto,
  ): Promise<AppResponse<ContextObjectCollectionDto> | StreamableFile> {
    return this.contextObjectsService.findAll(contextObjectsQuery)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a context object by id' })
  @ApiAppResponse(ContextObjectFeatureDto)
  @ApiNotFoundResponse({ description: 'Context object not found' })
  findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ContextObjectFeatureDto> {
    return this.contextObjectsService.findById(id)
  }

  @Post('import')
  @AdminOnly()
  @ApiOperation({
    summary: 'Import roads, railways, water, parking and other areas',
  })
  @ApiAppResponse(ContextObjectImportDto, {
    status: HttpStatus.CREATED,
    description: 'New context objects were created',
  })
  @ApiAppResponse(ContextObjectImportDto, {
    description: 'Only existing context objects were updated',
  })
  @ApiConflictResponse({ description: 'The city has not been imported yet' })
  async importContextObjects(
    @Res({ passthrough: true }) response: unknown,
  ): Promise<ContextObjectImportDto> {
    const importResult = await this.contextObjectsService.importContextObjects()

    this.httpAdapterHost.httpAdapter.status(
      response,
      importResult.created > 0 ? HttpStatus.CREATED : HttpStatus.OK,
    )

    return importResult
  }
}
