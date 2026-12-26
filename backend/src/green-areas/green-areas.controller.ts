import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Res,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'
import { CreateGreenAreaRequestDto } from './dto/create-green-area-request.dto.js'
import { GreenAreaCollectionDto } from './dto/green-area-collection.dto.js'
import { GreenAreaFeatureDto } from './dto/green-area-feature.dto.js'
import { GreenAreaImportDto } from './dto/green-area-import.dto.js'
import { GreenAreasQueryDto } from './dto/green-areas-query.dto.js'
import { UpdateGreenAreaRequestDto } from './dto/update-green-area-request.dto.js'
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

  @Post()
  @AdminOnly()
  @ApiOperation({ summary: 'Add a green area' })
  @ApiAppResponse(GreenAreaFeatureDto, { status: HttpStatus.CREATED })
  @ApiBadRequestResponse({
    description:
      'A field is invalid or the polygon does not lie inside the city',
  })
  @ApiConflictResponse({ description: 'The city has not been imported yet' })
  create(
    @Body() request: CreateGreenAreaRequestDto,
  ): Promise<GreenAreaFeatureDto> {
    return this.greenAreasService.create(request)
  }

  @Patch(':id')
  @AdminOnly()
  @ApiOperation({
    summary: 'Change the name, type, crown share or age of a green area',
  })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiAppResponse(GreenAreaFeatureDto)
  @ApiBadRequestResponse({ description: 'A field is invalid' })
  @ApiNotFoundResponse({ description: 'Green area not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() changes: UpdateGreenAreaRequestDto,
  ): Promise<GreenAreaFeatureDto> {
    return this.greenAreasService.update(id, changes)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @AdminOnly()
  @ApiOperation({ summary: 'Remove a green area, keeping its history' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiNoContentResponse({ description: 'The green area was removed' })
  @ApiNotFoundResponse({ description: 'Green area not found' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.greenAreasService.remove(id)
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
