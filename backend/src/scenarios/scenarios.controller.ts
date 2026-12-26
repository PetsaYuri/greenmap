import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'
import { CreateScenarioRequestDto } from './dto/create-scenario-request.dto.js'
import { ScenarioCalculationRequestDto } from './dto/scenario-calculation-request.dto.js'
import { ScenarioCalculationDto } from './dto/scenario-calculation.dto.js'
import { ScenarioListItemDto } from './dto/scenario-list-item.dto.js'
import { ScenarioDto } from './dto/scenario.dto.js'
import { UpdateScenarioRequestDto } from './dto/update-scenario-request.dto.js'
import { ScenariosService } from './scenarios.service.js'

@ApiTags('Scenarios')
@Controller('api/v1/scenarios')
export class ScenariosController {
  constructor(private readonly scenariosService: ScenariosService) {}

  @Post('calculate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Forecast the cell indicators after planting new green areas, without saving',
  })
  @ApiAppResponse(ScenarioCalculationDto, {
    description: 'Current, forecast and change of the affected cell indicators',
  })
  @ApiBadRequestResponse({
    description:
      'A planting is invalid, lies outside the city or overlaps another planting',
  })
  @ApiConflictResponse({
    description: 'The city has not been imported or has no current baseline',
  })
  calculate(
    @Body() request: ScenarioCalculationRequestDto,
  ): Promise<ScenarioCalculationDto> {
    return this.scenariosService.calculate(request)
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Save a scenario with its forecast' })
  @ApiAppResponse(ScenarioDto, { status: HttpStatus.CREATED })
  @ApiBadRequestResponse({
    description: 'The name or a planting is invalid',
  })
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  @ApiConflictResponse({
    description: 'The city has not been imported or has no current baseline',
  })
  create(
    @Req() { userId }: AuthenticatedRequest,
    @Body() request: CreateScenarioRequestDto,
  ): Promise<ScenarioDto> {
    return this.scenariosService.create(userId, request)
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get own scenarios, newest first' })
  @ApiAppResponse(ScenarioListItemDto, { isArray: true, paginated: true })
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  findAll(
    @Req() { userId }: AuthenticatedRequest,
    @Query() paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ScenarioListItemDto[]>> {
    return this.scenariosService.findAll(userId, paginationQuery)
  }

  @Get('published')
  @ApiOperation({ summary: 'Get published scenarios, newest first' })
  @ApiAppResponse(ScenarioListItemDto, { isArray: true, paginated: true })
  findAllPublished(
    @Query() paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ScenarioListItemDto[]>> {
    return this.scenariosService.findAllPublished(paginationQuery)
  }

  @Get('published/:code')
  @ApiOperation({
    summary: 'Get a published scenario by the code from its link',
  })
  @ApiParam({ name: 'code', type: String, format: 'uuid' })
  @ApiAppResponse(ScenarioDto)
  @ApiBadRequestResponse({ description: 'The code is invalid' })
  @ApiNotFoundResponse({ description: 'Published scenario not found' })
  findPublishedByCode(
    @Param('code', ParseUUIDPipe) code: string,
  ): Promise<ScenarioDto> {
    return this.scenariosService.findPublishedByCode(code)
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get own scenario with its plantings and forecast' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiAppResponse(ScenarioDto)
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  @ApiNotFoundResponse({ description: 'Scenario not found' })
  findById(
    @Req() { userId }: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ScenarioDto> {
    return this.scenariosService.findById(id, userId)
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary:
      'Change the name, the plantings or the publication of own scenario',
  })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiAppResponse(ScenarioDto)
  @ApiBadRequestResponse({
    description: 'The name or a planting is invalid',
  })
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  @ApiNotFoundResponse({ description: 'Scenario not found' })
  @ApiConflictResponse({
    description: 'The city has not been imported or has no current baseline',
  })
  update(
    @Req() { userId }: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: number,
    @Body() changes: UpdateScenarioRequestDto,
  ): Promise<ScenarioDto> {
    return this.scenariosService.update(id, userId, changes)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete own scenario' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiNoContentResponse({ description: 'The scenario was deleted' })
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  @ApiNotFoundResponse({ description: 'Scenario not found' })
  delete(
    @Req() { userId }: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.scenariosService.delete(id, userId)
  }
}
