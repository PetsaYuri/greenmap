import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import type { MultiPolygon } from 'geojson'
import { Repository } from 'typeorm'
import { CitiesService } from '../cities/cities.service.js'
import { splitIntoBatches } from '../utils/functions/split-into-batches.js'
import { GeodataFileReader } from '../utils/osm/geodata-file.reader.js'
import { ContextObjectEntity } from './context-object.entity.js'
import { ContextObjectsMapper } from './context-objects.mapper.js'
import { ContextObjectImportDto } from './dto/context-object-import.dto.js'
import type { ContextCandidate } from './interfaces/context-candidate.interface.js'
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
    private readonly configService: ConfigService,
  ) {}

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
