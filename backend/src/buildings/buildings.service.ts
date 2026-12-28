import {
  Injectable,
  Logger,
  NotFoundException,
  StreamableFile,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, SelectQueryBuilder } from 'typeorm'
import { CitiesService } from '../cities/cities.service.js'
import { splitIntoBatches } from '../utils/functions/split-into-batches.js'
import { GeodataFileReader } from '../utils/osm/geodata-file.reader.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppResponse } from '../utils/response/app-response.js'
import { BuildingEntity } from './building.entity.js'
import { BuildingsMapper } from './buildings.mapper.js'
import { BuildingCollectionDto } from './dto/building-collection.dto.js'
import { BuildingFeatureDto } from './dto/building-feature.dto.js'
import { BuildingImportDto } from './dto/building-import.dto.js'
import { BuildingsQueryDto } from './dto/buildings-query.dto.js'
import type { BuildingCandidate } from './interfaces/building-candidate.interface.js'
import { SELECT_ALL_BUILDINGS_QUERY } from './queries/select-all-buildings.query.js'
import { SELECT_BUILDINGS_IN_CITY_QUERY } from './queries/select-buildings-in-city.query.js'

@Injectable()
export class BuildingsService {
  private readonly logger = new Logger(BuildingsService.name)

  constructor(
    @InjectRepository(BuildingEntity)
    private readonly buildingRepository: Repository<BuildingEntity>,
    private readonly citiesService: CitiesService,
    private readonly geodataFileReader: GeodataFileReader,
    private readonly buildingsMapper: BuildingsMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
    private readonly configService: ConfigService,
  ) {}

  async findAll(
    buildingsQuery: BuildingsQueryDto,
  ): Promise<AppResponse<BuildingCollectionDto> | StreamableFile> {
    const { cityId, bbox, page, size, loadAll } = buildingsQuery

    if (loadAll) {
      return this.loadAllBuildings(buildingsQuery)
    }

    const buildingQuery = this.createReadQuery()

    if (cityId) {
      buildingQuery.andWhere('building.cityId = :cityId', { cityId })
    }

    if (bbox) {
      const [minLon, minLat, maxLon, maxLat] = bbox
      buildingQuery.andWhere(
        'ST_Intersects(building.area_boundary, ST_MakeEnvelope(:minLon, :minLat, :maxLon, :maxLat, 4326))',
        { minLon, minLat, maxLon, maxLat },
      )
    }

    const total = await buildingQuery.getCount()
    const features = await this.loadFeatures(
      buildingQuery.skip(page * size).take(size),
    )

    return new AppResponse(
      this.buildingsMapper.toFeatureCollection(features),
      this.appPaginationMapper.toPagination(buildingsQuery, total),
    )
  }

  async findById(id: number): Promise<BuildingFeatureDto> {
    const [feature] = await this.loadFeatures(
      this.createReadQuery().where('building.id = :id', { id }),
    )

    if (!feature) {
      throw new NotFoundException(`Building ${id} not found`)
    }

    return feature
  }

  private async loadAllBuildings({
    cityId,
    bbox,
  }: BuildingsQueryDto): Promise<StreamableFile> {
    const [{ body }]: { body: string }[] = await this.buildingRepository.query(
      SELECT_ALL_BUILDINGS_QUERY,
      [cityId ?? null, bbox ?? null],
    )

    return new StreamableFile(Buffer.from(body), { type: 'application/json' })
  }

  private createReadQuery(): SelectQueryBuilder<BuildingEntity> {
    return this.buildingRepository
      .createQueryBuilder('building')
      .addSelect('ST_Area(building.area_boundary_m)', 'areaSquareMeters')
      .orderBy('building.id')
  }

  private async loadFeatures(
    buildingQuery: SelectQueryBuilder<BuildingEntity>,
  ): Promise<BuildingFeatureDto[]> {
    const { entities, raw } = await buildingQuery.getRawAndEntities<{
      areaSquareMeters: number
    }>()

    return entities.map((building, index) =>
      this.buildingsMapper.toFeature(building, raw[index].areaSquareMeters),
    )
  }

  async importBuildings(): Promise<BuildingImportDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const osmFeatures = await this.geodataFileReader.readFeatures()

    const candidates = osmFeatures
      .map((osmFeature) => this.buildingsMapper.toCandidate(osmFeature))
      .filter((candidate) => candidate !== null)
    const storedKeys = await this.findStoredKeys(cityId)
    const importBatchSize = this.configService.get<number>(
      'BUILDINGS_IMPORT_BATCH_SIZE',
    )!

    let createdCount = 0
    let updatedCount = 0

    for (const batch of splitIntoBatches(candidates, importBatchSize)) {
      const candidatesInCity = await this.selectInCity(batch, cityId)
      const batchUpdatedCount = candidatesInCity.filter((candidate) =>
        storedKeys.has(this.toOsmKey(candidate)),
      ).length

      await this.saveBuildings(candidatesInCity, cityId)

      updatedCount += batchUpdatedCount
      createdCount += candidatesInCity.length - batchUpdatedCount
    }

    const importResult = this.buildingsMapper.toImportDto(
      createdCount,
      updatedCount,
      candidates.length - createdCount - updatedCount,
    )
    this.logger.log(`Imported buildings: ${JSON.stringify(importResult)}`)

    return importResult
  }

  private async selectInCity(
    candidates: BuildingCandidate[],
    cityId: number,
  ): Promise<BuildingCandidate[]> {
    const boundaries = candidates.map((candidate) => candidate.areaBoundary)
    const selectedRows: { position: number }[] =
      await this.buildingRepository.query(SELECT_BUILDINGS_IN_CITY_QUERY, [
        JSON.stringify(boundaries),
        cityId,
      ])

    return selectedRows.map(({ position }) => candidates[position - 1])
  }

  private async findStoredKeys(cityId: number): Promise<Set<string>> {
    const storedBuildings = await this.buildingRepository.find({
      select: { id: true, osmType: true, osmId: true },
      where: { cityId },
    })

    return new Set(storedBuildings.map((building) => this.toOsmKey(building)))
  }

  private async saveBuildings(
    candidates: BuildingCandidate[],
    cityId: number,
  ): Promise<void> {
    if (candidates.length === 0) {
      return
    }

    const buildings = candidates.map((candidate) => ({ ...candidate, cityId }))

    await this.buildingRepository.upsert(buildings, ['osmType', 'osmId'])
  }

  private toOsmKey({
    osmType,
    osmId,
  }: Pick<BuildingEntity, 'osmType' | 'osmId'>): string {
    return `${osmType}/${osmId}`
  }
}
