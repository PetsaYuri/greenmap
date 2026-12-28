import {
  Injectable,
  Logger,
  NotFoundException,
  StreamableFile,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import type { MultiPolygon } from 'geojson'
import { Repository, SelectQueryBuilder } from 'typeorm'
import { CitiesService } from '../cities/cities.service.js'
import { splitIntoBatches } from '../utils/functions/split-into-batches.js'
import { GeodataFileReader } from '../utils/osm/geodata-file.reader.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppResponse } from '../utils/response/app-response.js'
import { ContextObjectEntity } from './context-object.entity.js'
import { ContextObjectsMapper } from './context-objects.mapper.js'
import { ContextObjectCollectionDto } from './dto/context-object-collection.dto.js'
import { ContextObjectFeatureDto } from './dto/context-object-feature.dto.js'
import { ContextObjectImportDto } from './dto/context-object-import.dto.js'
import { ContextObjectsQueryDto } from './dto/context-objects-query.dto.js'
import type { ContextCandidate } from './interfaces/context-candidate.interface.js'
import { SELECT_ALL_CONTEXT_OBJECTS_QUERY } from './queries/select-all-context-objects.query.js'
import { SELECT_CONTEXT_OBJECTS_IN_CITY_QUERY } from './queries/select-context-objects-in-city.query.js'

@Injectable()
export class ContextObjectsService {
  private readonly logger = new Logger(ContextObjectsService.name)

  constructor(
    @InjectRepository(ContextObjectEntity)
    private readonly contextObjectRepository: Repository<ContextObjectEntity>,
    private readonly citiesService: CitiesService,
    private readonly geodataFileReader: GeodataFileReader,
    private readonly contextObjectsMapper: ContextObjectsMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
    private readonly configService: ConfigService,
  ) {}

  async findAll(
    contextObjectsQuery: ContextObjectsQueryDto,
  ): Promise<AppResponse<ContextObjectCollectionDto> | StreamableFile> {
    const { cityId, category, page, size, loadAll } = contextObjectsQuery

    if (loadAll) {
      return this.loadAllContextObjects(contextObjectsQuery)
    }

    const contextObjectQuery = this.createReadQuery()

    if (cityId) {
      contextObjectQuery.andWhere('contextObject.cityId = :cityId', { cityId })
    }

    if (category) {
      contextObjectQuery.andWhere('contextObject.category = :category', {
        category,
      })
    }

    const total = await contextObjectQuery.getCount()
    const features = await this.loadFeatures(
      contextObjectQuery.skip(page * size).take(size),
    )

    return new AppResponse(
      this.contextObjectsMapper.toFeatureCollection(features),
      this.appPaginationMapper.toPagination(contextObjectsQuery, total),
    )
  }

  async findById(id: number): Promise<ContextObjectFeatureDto> {
    const [feature] = await this.loadFeatures(
      this.createReadQuery().where('contextObject.id = :id', { id }),
    )

    if (!feature) {
      throw new NotFoundException(`Context object ${id} not found`)
    }

    return feature
  }

  private async loadAllContextObjects({
    cityId,
    category,
  }: ContextObjectsQueryDto): Promise<StreamableFile> {
    const [{ body }]: { body: string }[] =
      await this.contextObjectRepository.query(
        SELECT_ALL_CONTEXT_OBJECTS_QUERY,
        [cityId ?? null, category ?? null],
      )

    return new StreamableFile(Buffer.from(body), { type: 'application/json' })
  }

  private createReadQuery(): SelectQueryBuilder<ContextObjectEntity> {
    return this.contextObjectRepository
      .createQueryBuilder('contextObject')
      .addSelect('ST_Area("contextObject".area_boundary_m)', 'areaSquareMeters')
      .orderBy('contextObject.id')
  }

  private async loadFeatures(
    contextObjectQuery: SelectQueryBuilder<ContextObjectEntity>,
  ): Promise<ContextObjectFeatureDto[]> {
    const { entities, raw } = await contextObjectQuery.getRawAndEntities<{
      areaSquareMeters: number
    }>()

    return entities.map((contextObject, index) =>
      this.contextObjectsMapper.toFeature(
        contextObject,
        raw[index].areaSquareMeters,
      ),
    )
  }

  async importContextObjects(): Promise<ContextObjectImportDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const polygonFeatures = await this.geodataFileReader.readFeatures()
    const lineFeatures = await this.geodataFileReader.readLineFeatures()

    const candidates = [
      ...polygonFeatures.map((osmFeature) =>
        this.contextObjectsMapper.toPolygonCandidate(osmFeature),
      ),
      ...lineFeatures.map((osmFeature) =>
        this.contextObjectsMapper.toLineCandidate(osmFeature),
      ),
    ].filter((candidate) => candidate !== null)

    const storedKeys = await this.findStoredKeys(cityId)
    const importBatchSize = this.configService.get<number>(
      'CONTEXT_IMPORT_BATCH_SIZE',
    )!

    let createdCount = 0
    let updatedCount = 0

    for (const batch of splitIntoBatches(candidates, importBatchSize)) {
      const contextObjects = await this.clipToCity(batch, cityId)
      const batchUpdatedCount = contextObjects.filter((contextObject) =>
        storedKeys.has(this.toOsmKey(contextObject)),
      ).length

      await this.saveContextObjects(contextObjects)

      updatedCount += batchUpdatedCount
      createdCount += contextObjects.length - batchUpdatedCount
    }

    const importResult = this.contextObjectsMapper.toImportDto(
      createdCount,
      updatedCount,
      candidates.length - createdCount - updatedCount,
    )
    this.logger.log(`Imported context objects: ${JSON.stringify(importResult)}`)

    return importResult
  }

  private async clipToCity(
    candidates: ContextCandidate[],
    cityId: number,
  ): Promise<Omit<ContextObjectEntity, 'id'>[]> {
    const sources = candidates.map(({ geometry, bufferMeters }) => ({
      geometry,
      buffer_meters: bufferMeters,
    }))
    const clippedRows: { position: number; areaBoundary: MultiPolygon }[] =
      await this.contextObjectRepository.query(
        SELECT_CONTEXT_OBJECTS_IN_CITY_QUERY,
        [JSON.stringify(sources), cityId],
      )

    return clippedRows.map(({ position, areaBoundary }) => {
      const { osmType, osmId, category, kind } = candidates[position - 1]

      return { cityId, category, kind, osmType, osmId, areaBoundary }
    })
  }

  private async findStoredKeys(cityId: number): Promise<Set<string>> {
    const storedObjects = await this.contextObjectRepository.find({
      select: { id: true, osmType: true, osmId: true },
      where: { cityId },
    })

    return new Set(storedObjects.map((object) => this.toOsmKey(object)))
  }

  private async saveContextObjects(
    contextObjects: Omit<ContextObjectEntity, 'id'>[],
  ): Promise<void> {
    if (contextObjects.length === 0) {
      return
    }

    await this.contextObjectRepository.upsert(contextObjects, [
      'osmType',
      'osmId',
    ])
  }

  private toOsmKey({
    osmType,
    osmId,
  }: Pick<ContextObjectEntity, 'osmType' | 'osmId'>): string {
    return `${osmType}/${osmId}`
  }
}
