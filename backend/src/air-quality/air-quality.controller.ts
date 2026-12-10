import { Controller, Get } from '@nestjs/common'
import { ApiConflictResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AirQualityService } from './air-quality.service.js'
import { AirStationsDto } from './dto/air-stations.dto.js'

@ApiTags('Air quality')
@Controller('api/v1/air-quality')
export class AirQualityController {
  constructor(private readonly airQualityService: AirQualityService) {}

  @Get('stations')
  @ApiOperation({
    summary: 'Get the air quality stations with their latest measurement',
  })
  @ApiAppResponse(AirStationsDto)
  @ApiConflictResponse({ description: 'The city has not been imported' })
  findStations(): Promise<AirStationsDto> {
    return this.airQualityService.findStations()
  }
}
