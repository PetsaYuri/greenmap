import { Controller, Get, HttpStatus, Post } from '@nestjs/common'
import {
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { BaselinesService } from './baselines.service.js'
import { BaselineVersionDto } from './dto/baseline-version.dto.js'
import { CurrentBaselineDto } from './dto/current-baseline.dto.js'

@ApiTags('Baselines')
@Controller('api/v1/baselines')
export class BaselinesController {
  constructor(private readonly baselinesService: BaselinesService) {}

  @Get('current')
  @ApiOperation({ summary: 'Get the current baseline version' })
  @ApiAppResponse(CurrentBaselineDto)
  @ApiNotFoundResponse({ description: 'There is no current baseline version' })
  @ApiConflictResponse({ description: 'The city has not been imported' })
  getCurrentBaseline(): Promise<CurrentBaselineDto> {
    return this.baselinesService.getCurrentBaseline()
  }

  @Post()
  @AdminOnly()
  @ApiOperation({
    summary: 'Compute the baseline indicators of all cells as a new version',
  })
  @ApiAppResponse(BaselineVersionDto, {
    status: HttpStatus.CREATED,
    description: 'A new current baseline version was created',
  })
  @ApiConflictResponse({
    description:
      'The city has not been imported or the grid has not been generated yet',
  })
  createBaseline(): Promise<BaselineVersionDto> {
    return this.baselinesService.createBaseline()
  }

  @Post('incremental')
  @AdminOnly()
  @ApiOperation({
    summary:
      'Recompute only the cells affected by green area changes as a new version',
  })
  @ApiAppResponse(BaselineVersionDto, {
    status: HttpStatus.CREATED,
    description: 'A new current baseline version was created',
  })
  @ApiConflictResponse({
    description:
      'There are no changes since the current version, or a full recalculation is required',
  })
  createIncrementalBaseline(): Promise<BaselineVersionDto> {
    return this.baselinesService.createIncrementalBaseline()
  }
}
