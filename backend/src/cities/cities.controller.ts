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
import { ApiNotFoundResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { AdminOnly } from '../auth/decorators/admin-only.decorator.js'
import { CitiesService } from './cities.service.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { ApiAppResponse } from '../utils/response/api-app-response.decorator.js'
import { AppResponse } from '../utils/response/app-response.js'
import { CityFeatureDto } from './dto/city-feature.dto.js'
import { CityDto } from './dto/city.dto.js'

@ApiTags('Cities')
@Controller('api/v1/cities')
export class CitiesController {
  constructor(
    private readonly citiesService: CitiesService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all cities' })
  @ApiAppResponse(CityDto, { isArray: true, paginated: true })
  findAll(
    @Query() paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<CityDto[]>> {
    return this.citiesService.findAll(paginationQuery)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a city with its boundary' })
  @ApiAppResponse(CityFeatureDto)
  @ApiNotFoundResponse({ description: 'City not found' })
  findById(@Param('id', ParseIntPipe) id: number): Promise<CityFeatureDto> {
    return this.citiesService.findById(id)
  }

  @Post('import')
  @AdminOnly()
  @ApiOperation({ summary: 'Import the city boundary from the GeoJSON file' })
  @ApiAppResponse(CityDto, {
    status: HttpStatus.CREATED,
    description: 'The city was created',
  })
  @ApiAppResponse(CityDto, { description: 'The city was updated' })
  async importCity(
    @Res({ passthrough: true }) response: unknown,
  ): Promise<CityDto> {
    const { city, created } = await this.citiesService.importCity()
    this.httpAdapterHost.httpAdapter.status(
      response,
      created ? HttpStatus.CREATED : HttpStatus.OK,
    )
    return city
  }
}
