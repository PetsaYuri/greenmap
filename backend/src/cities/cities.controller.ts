import {
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Res,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { CitiesService } from './cities.service.js'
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
  @ApiOkResponse({ type: [CityDto] })
  findAll(): Promise<CityDto[]> {
    return this.citiesService.findAll()
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a city with its boundary' })
  @ApiOkResponse({ type: CityFeatureDto })
  @ApiNotFoundResponse({ description: 'City not found' })
  findById(@Param('id', ParseIntPipe) id: number): Promise<CityFeatureDto> {
    return this.citiesService.findById(id)
  }

  @Post('import')
  @ApiOperation({ summary: 'Import the city boundary from the GeoJSON file' })
  @ApiCreatedResponse({ type: CityDto, description: 'The city was created' })
  @ApiOkResponse({ type: CityDto, description: 'The city was updated' })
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
