import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'
import { BioIndicationService } from './bio-indication.service.js'
import { CreateObservationRequestDto } from './dto/create-observation-request.dto.js'
import { ObservationDto } from './dto/observation.dto.js'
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
