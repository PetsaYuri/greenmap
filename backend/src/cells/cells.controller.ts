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
import { CellsService } from './cells.service.js'
import { CellCollectionDto } from './dto/cell-collection.dto.js'
import { CellFeatureDto } from './dto/cell-feature.dto.js'
import { CellGenerationDto } from './dto/cell-generation.dto.js'
import { CellsQueryDto } from './dto/cells-query.dto.js'

@ApiTags('Cells')
@Controller('api/v1/cells')
export class CellsController {
  constructor(
    private readonly cellsService: CellsService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get grid cells, filtered by city' })
  @ApiAppResponse(CellCollectionDto, { paginated: true })
  @ApiBadRequestResponse({ description: 'Invalid city_id, page or size' })
  findAll(
    @Query() cellsQuery: CellsQueryDto,
  ): Promise<AppResponse<CellCollectionDto>> {
    return this.cellsService.findAll(cellsQuery)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a grid cell by id' })
  @ApiAppResponse(CellFeatureDto)
  @ApiNotFoundResponse({ description: 'Cell not found' })
  findById(@Param('id', ParseIntPipe) id: number): Promise<CellFeatureDto> {
    return this.cellsService.findById(id)
  }

  @Post('generate')
  @AdminOnly()
  @ApiOperation({
    summary: 'Generate the INSPIRE-aligned grid cells clipped to the city',
  })
  @ApiAppResponse(CellGenerationDto, {
    status: HttpStatus.CREATED,
    description: 'New cells were created',
  })
  @ApiAppResponse(CellGenerationDto, {
    description: 'Only existing cells were updated or removed',
  })
  @ApiConflictResponse({ description: 'The city has not been imported yet' })
  async generateCells(
    @Res({ passthrough: true }) response: unknown,
  ): Promise<CellGenerationDto> {
    const generationResult = await this.cellsService.generateCells()

    this.httpAdapterHost.httpAdapter.status(
      response,
      generationResult.created > 0 ? HttpStatus.CREATED : HttpStatus.OK,
    )

    return generationResult
  }
}
