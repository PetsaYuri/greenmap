import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { ScenarioCalculationRequestDto } from './dto/scenario-calculation-request.dto.js'
import { ScenarioCalculationDto } from './dto/scenario-calculation.dto.js'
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
}
