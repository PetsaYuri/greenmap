import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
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
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'
import { BioIndicationService } from './bio-indication.service.js'
import { BioCellsQueryDto } from './dto/bio-cells-query.dto.js'
import { BioCellsDto } from './dto/bio-cells.dto.js'
import { CreateObservationRequestDto } from './dto/create-observation-request.dto.js'
import { ObservationDto } from './dto/observation.dto.js'
import { ReviewObservationRequestDto } from './dto/review-observation-request.dto.js'
import { ReviewObservationDto } from './dto/review-observation.dto.js'
import { TreeSpeciesDto } from './dto/tree-species.dto.js'

@ApiTags('Bioindication')
@Controller('api/v1/bio-indication')
export class BioIndicationController {
  constructor(private readonly bioIndicationService: BioIndicationService) {}

  @Get('tree-species')
  @ApiOperation({ summary: 'Get the tree species that can be surveyed' })
  @ApiAppResponse(TreeSpeciesDto, { isArray: true })
  findTreeSpecies(): Promise<TreeSpeciesDto[]> {
    return this.bioIndicationService.findTreeSpecies()
  }

  @Get('cells')
  @ApiOperation({
    summary: 'Get the lichen and moss indicators of the cells',
  })
  @ApiAppResponse(BioCellsDto)
  @ApiBadRequestResponse({ description: 'The bark group is invalid' })
  @ApiConflictResponse({ description: 'The city has not been imported' })
  findCellIndicators(
    @Query() { barkGroup }: BioCellsQueryDto,
  ): Promise<BioCellsDto> {
    return this.bioIndicationService.findCellIndicators(barkGroup)
  }

  @Get('observations')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get own observations, newest first' })
  @ApiAppResponse(ObservationDto, { isArray: true, paginated: true })
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  findObservations(
    @Req() { userId }: AuthenticatedRequest,
    @Query() paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ObservationDto[]>> {
    return this.bioIndicationService.findObservations(userId, paginationQuery)
  }

  @Get('observations/new')
  @AdminOnly()
  @ApiOperation({
    summary: 'Get the observations waiting for review, oldest first',
  })
  @ApiAppResponse(ReviewObservationDto, { isArray: true, paginated: true })
  findNewObservations(
    @Query() paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ReviewObservationDto[]>> {
    return this.bioIndicationService.findNewObservations(paginationQuery)
  }

  @Patch('observations/:id/review')
  @AdminOnly()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Confirm an observation, optionally corrected, or reject it',
  })
  @ApiNoContentResponse({ description: 'The observation has been reviewed' })
  @ApiBadRequestResponse({ description: 'A field is invalid' })
  @ApiNotFoundResponse({ description: 'The observation does not exist' })
  @ApiConflictResponse({
    description: 'The observation has already been reviewed',
  })
  reviewObservation(
    @Req() { userId }: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: ReviewObservationRequestDto,
  ): Promise<void> {
    return this.bioIndicationService.reviewObservation(userId, id, request)
  }

  @Post('observations')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Submit an observation of lichens or mosses' })
  @ApiAppResponse(ObservationDto, { status: HttpStatus.CREATED })
  @ApiBadRequestResponse({
    description:
      'A field is invalid, the location is not accurate enough or outside the city',
  })
  @ApiUnauthorizedResponse({ description: 'Not logged in' })
  @ApiConflictResponse({ description: 'The city has not been imported' })
  createObservation(
    @Req() { userId }: AuthenticatedRequest,
    @Body() request: CreateObservationRequestDto,
  ): Promise<ObservationDto> {
    return this.bioIndicationService.createObservation(userId, request)
  }
}
