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
import { BuildingsService } from './buildings.service.js'
import { BuildingCollectionDto } from './dto/building-collection.dto.js'
import { BuildingFeatureDto } from './dto/building-feature.dto.js'
import { BuildingImportDto } from './dto/building-import.dto.js'
import { BuildingsQueryDto } from './dto/buildings-query.dto.js'

@ApiTags('Buildings')
@Controller('api/v1/buildings')
export class BuildingsController {
  constructor(
    private readonly buildingsService: BuildingsService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get buildings, filtered by city and map area' })
  @ApiAppResponse(BuildingCollectionDto, { paginated: true })
  @ApiBadRequestResponse({
    description: 'Invalid city_id, bbox, page, size or load_all',
  })
  @UseInterceptors(LoadAllCacheInterceptor)
  findAll(
    @Query() buildingsQuery: BuildingsQueryDto,
  ): Promise<AppResponse<BuildingCollectionDto> | StreamableFile> {
    return this.buildingsService.findAll(buildingsQuery)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a building by id' })
  @ApiAppResponse(BuildingFeatureDto)
  @ApiNotFoundResponse({ description: 'Building not found' })
  findById(@Param('id', ParseIntPipe) id: number): Promise<BuildingFeatureDto> {
    return this.buildingsService.findById(id)
  }

  @Post('import')
  @AdminOnly()
  @ApiOperation({ summary: 'Import buildings from the GeoJSON file' })
  @ApiAppResponse(BuildingImportDto, {
    status: HttpStatus.CREATED,
    description: 'New buildings were created',
  })
  @ApiAppResponse(BuildingImportDto, {
    description: 'Only existing buildings were updated',
  })
  @ApiConflictResponse({ description: 'The city has not been imported yet' })
  async importBuildings(
    @Res({ passthrough: true }) response: unknown,
  ): Promise<BuildingImportDto> {
    const importResult = await this.buildingsService.importBuildings()

    this.httpAdapterHost.httpAdapter.status(
      response,
      importResult.created > 0 ? HttpStatus.CREATED : HttpStatus.OK,
    )

    return importResult
  }
}
