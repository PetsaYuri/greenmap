import {
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Res,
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
import { GreenAreaCollectionDto } from './dto/green-area-collection.dto.js'
import { GreenAreaFeatureDto } from './dto/green-area-feature.dto.js'
import { GreenAreaImportDto } from './dto/green-area-import.dto.js'
import { GreenAreasQueryDto } from './dto/green-areas-query.dto.js'
import { GreenAreasService } from './green-areas.service.js'

@ApiTags('Green areas')
@Controller('api/v1/green-areas')
export class GreenAreasController {
  constructor(
    private readonly greenAreasService: GreenAreasService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get green areas, filtered by city and map area' })
  @ApiAppResponse(GreenAreaCollectionDto, { paginated: true })
  @ApiBadRequestResponse({ description: 'Invalid city_id, bbox, page or size' })
  findAll(
    @Query() greenAreasQuery: GreenAreasQueryDto,
  ): Promise<AppResponse<GreenAreaCollectionDto>> {
    return this.greenAreasService.findAll(greenAreasQuery)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a green area by id' })
  @ApiAppResponse(GreenAreaFeatureDto)
  @ApiNotFoundResponse({ description: 'Green area not found' })
  findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GreenAreaFeatureDto> {
    return this.greenAreasService.findById(id)
  }

  @Post('import')
  @AdminOnly()
  @ApiOperation({ summary: 'Import green areas from the GeoJSON file' })
  @ApiAppResponse(GreenAreaImportDto, {
    status: HttpStatus.CREATED,
    description: 'New green areas were created',
  })
  @ApiAppResponse(GreenAreaImportDto, {
    description: 'Only existing green areas were updated',
  })
  @ApiConflictResponse({ description: 'The city has not been imported yet' })
  async importGreenAreas(
    @Res({ passthrough: true }) response: unknown,
  ): Promise<GreenAreaImportDto> {
    const importResult = await this.greenAreasService.importGreenAreas()

    this.httpAdapterHost.httpAdapter.status(
      response,
      importResult.created > 0 ? HttpStatus.CREATED : HttpStatus.OK,
    )

    return importResult
  }
}
