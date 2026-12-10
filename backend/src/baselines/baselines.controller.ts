import { Controller, HttpStatus, Post } from '@nestjs/common'
import { ApiConflictResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { BaselinesService } from './baselines.service.js'
import { BaselineVersionDto } from './dto/baseline-version.dto.js'

@ApiTags('Baselines')
@Controller('api/v1/baselines')
export class BaselinesController {
  constructor(private readonly baselinesService: BaselinesService) {}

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
}
