import { Controller, Get, Query } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AirQualityService } from './air-quality.service.js'
import { AirQualityCellsQueryDto } from './dto/air-quality-cells-query.dto.js'
import { AirQualityCellsDto } from './dto/air-quality-cells.dto.js'
import { AirStationsDto } from './dto/air-stations.dto.js'

@ApiTags('Air quality')
@Controller('api/v1/air-quality')
export class AirQualityController {
  constructor(private readonly airQualityService: AirQualityService) {}

  @Get('cells')
  @ApiOperation({
    summary: 'Get PM2.5 and PM10 of the cells averaged over a period',
  })
  @ApiAppResponse(AirQualityCellsDto)
  @ApiBadRequestResponse({ description: 'The period is invalid' })
  @ApiConflictResponse({ description: 'The city has not been imported' })
  findCells(
    @Query() { period }: AirQualityCellsQueryDto,
  ): Promise<AirQualityCellsDto> {
    return this.airQualityService.findCells(period)
  }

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
