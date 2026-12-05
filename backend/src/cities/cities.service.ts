import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import type { MultiPolygon } from 'geojson'
import { Repository } from 'typeorm'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { GeodataFileReader } from '../utils/osm/geodata-file.reader.js'
import { AppResponse } from '../utils/response/app-response.js'
import { CitiesMapper } from './cities.mapper.js'
import { CityEntity } from './city.entity.js'
import { CityFeatureDto } from './dto/city-feature.dto.js'
import { CityDto } from './dto/city.dto.js'
import type { CityImportResult } from './interfaces/city-import-result.interface.js'

const VALID_MULTI_POLYGON = `
  ST_Multi(ST_CollectionExtract(
    ST_MakeValid(ST_SetSRID(ST_GeomFromGeoJSON(:boundary), 4326)),
    3
  ))
`

@Injectable()
export class CitiesService {
  private readonly logger = new Logger(CitiesService.name)

  constructor(
    @InjectRepository(CityEntity)
    private readonly cityRepository: Repository<CityEntity>,
    private readonly configService: ConfigService,
    private readonly geodataFileReader: GeodataFileReader,
    private readonly citiesMapper: CitiesMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
  ) {}

  async findAll(
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<CityDto[]>> {
    const { page, size } = paginationQuery
    const [cities, total] = await this.cityRepository.findAndCount({
      select: { id: true, name: true },
      order: { name: 'ASC', id: 'ASC' },
      skip: page * size,
      take: size,
    })

    return new AppResponse(
      cities.map((city) => this.citiesMapper.toDto(city)),
      this.appPaginationMapper.toPagination(paginationQuery, total),
    )
  }

  async findById(id: number): Promise<CityFeatureDto> {
    const city = await this.cityRepository.findOneBy({ id })

    if (!city) {
      throw new NotFoundException(`City ${id} not found`)
    }

    return this.citiesMapper.toFeature(city)
  }

  async importCity(): Promise<CityImportResult> {
    const relationId = this.configService.get<number>('CITY_OSM_RELATION_ID')!
    const { name, geometry } =
      await this.geodataFileReader.findBoundary(relationId)

    const cityExists = await this.cityRepository.existsBy({ name })
    const cityId = await this.saveBoundary(name, geometry)
    this.logger.log(
      `${cityExists ? 'Updated' : 'Created'} city "${name}" (id ${cityId})`,
    )

    return {
      city: this.citiesMapper.toDto({ id: cityId, name }),
      created: !cityExists,
    }
  }

  async getImportedCityId(): Promise<number> {
    const [city] = await this.cityRepository.find({
      select: { id: true },
      order: { id: 'ASC' },
      take: 1,
    })

    if (!city) {
      throw new ConflictException('Import the city first')
    }

    return city.id
  }

  private async saveBoundary(
    name: string,
    boundary: MultiPolygon,
  ): Promise<number> {
    const insertResult = await this.cityRepository
      .createQueryBuilder()
      .insert()
      .values({ name, areaBoundary: () => VALID_MULTI_POLYGON })
      .setParameter('boundary', JSON.stringify(boundary))
      .orUpdate(['area_boundary'], ['name'])
      .returning(['id'])
      .execute()
    const [savedCity] = insertResult.raw as { id: number }[]

    return savedCity.id
  }
}
