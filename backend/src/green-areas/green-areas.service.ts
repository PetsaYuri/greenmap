import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import type { MultiPolygon } from 'geojson'
import { IsNull, Repository, SelectQueryBuilder } from 'typeorm'
import { CitiesService } from '../cities/cities.service.js'
import type { GeoJsonPolygonDto } from '../utils/geojson/dto/geojson-polygon.dto.js'
import { GeodataFileReader } from '../utils/osm/geodata-file.reader.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppResponse } from '../utils/response/app-response.js'
import type { GreenType } from '../shared/enums/green-type.js'
import { CreateGreenAreaRequestDto } from './dto/create-green-area-request.dto.js'
import { GreenAreaCollectionDto } from './dto/green-area-collection.dto.js'
import { GreenAreaFeatureDto } from './dto/green-area-feature.dto.js'
import { GreenAreaImportDto } from './dto/green-area-import.dto.js'
import { GreenAreasQueryDto } from './dto/green-areas-query.dto.js'
import { UpdateGreenAreaRequestDto } from './dto/update-green-area-request.dto.js'
import { GreenAreaSource } from './enums/green-area-source.enum.js'
import { GreenAreaEntity } from './green-area.entity.js'
import { GreenAreasMapper } from './green-areas.mapper.js'
import type { GreenAreaCandidate } from './interfaces/green-area-candidate.interface.js'
import { CHECK_AREA_IN_CITY_QUERY } from './queries/check-area-in-city.query.js'
import { CLIP_TO_CITY_QUERY } from './queries/clip-to-city.query.js'

const GENERATED_NAME = /^([a-z]+)_(\d+)$/

@Injectable()
export class GreenAreasService {
  private readonly logger = new Logger(GreenAreasService.name)

  constructor(
    @InjectRepository(GreenAreaEntity)
    private readonly greenAreaRepository: Repository<GreenAreaEntity>,
    private readonly citiesService: CitiesService,
    private readonly geodataFileReader: GeodataFileReader,
    private readonly greenAreasMapper: GreenAreasMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
  ) {}

  async findAll(
    greenAreasQuery: GreenAreasQueryDto,
  ): Promise<AppResponse<GreenAreaCollectionDto>> {
    const { cityId, bbox, page, size } = greenAreasQuery
    const greenAreaQuery = this.createReadQuery()

    if (cityId) {
      greenAreaQuery.andWhere('green_area.cityId = :cityId', { cityId })
    }

    if (bbox) {
      const [minLon, minLat, maxLon, maxLat] = bbox
      greenAreaQuery.andWhere(
        'ST_Intersects(green_area.area_boundary, ST_MakeEnvelope(:minLon, :minLat, :maxLon, :maxLat, 4326))',
        { minLon, minLat, maxLon, maxLat },
      )
    }

    const total = await greenAreaQuery.getCount()
    const features = await this.loadFeatures(
      greenAreaQuery.skip(page * size).take(size),
    )

    return new AppResponse(
      this.greenAreasMapper.toFeatureCollection(features),
      this.appPaginationMapper.toPagination(greenAreasQuery, total),
    )
  }

  async findById(id: number): Promise<GreenAreaFeatureDto> {
    const [feature] = await this.loadFeatures(
      this.createReadQuery().andWhere('green_area.id = :id', { id }),
    )

    if (!feature) {
      throw new NotFoundException(`Green area ${id} not found`)
    }

    return feature
  }

  async create({
    geometry,
    name,
    type,
    crownShare,
    age,
  }: CreateGreenAreaRequestDto): Promise<GreenAreaFeatureDto> {
    const cityId = await this.citiesService.getImportedCityId()

    await this.checkAreaInCity(geometry, cityId)

    const { id } = await this.greenAreaRepository.save(
      this.greenAreaRepository.create({
        cityId,
        name,
        type,
        crownShare: crownShare ?? null,
        age,
        source: GreenAreaSource.MANUAL,
        areaBoundary: {
          type: 'MultiPolygon',
          coordinates: [geometry.coordinates],
        },
      }),
    )

    return this.findById(id)
  }

  async update(
    id: number,
    changes: UpdateGreenAreaRequestDto,
  ): Promise<GreenAreaFeatureDto> {
    const greenArea = await this.loadGreenAreaOrThrow(id)

    await this.greenAreaRepository.save(
      this.greenAreaRepository.merge(greenArea, changes),
    )

    return this.findById(id)
  }

  async remove(id: number): Promise<void> {
    const greenArea = await this.loadGreenAreaOrThrow(id)
    greenArea.validTo = new Date()

    await this.greenAreaRepository.save(greenArea)
  }

  private async loadGreenAreaOrThrow(id: number): Promise<GreenAreaEntity> {
    const greenArea = await this.greenAreaRepository.findOneBy({
      id,
      validTo: IsNull(),
    })

    if (!greenArea) {
      throw new NotFoundException(`Green area ${id} not found`)
    }

    return greenArea
  }

  private async checkAreaInCity(
    geometry: GeoJsonPolygonDto,
    cityId: number,
  ): Promise<void> {
    const [{ isAccepted }]: { isAccepted: boolean }[] =
      await this.greenAreaRepository.query(CHECK_AREA_IN_CITY_QUERY, [
        JSON.stringify(geometry),
        cityId,
      ])

    if (!isAccepted) {
      throw new BadRequestException(
        'The polygon is invalid or does not lie inside the city',
      )
    }
  }

  private createReadQuery(): SelectQueryBuilder<GreenAreaEntity> {
    return this.greenAreaRepository
      .createQueryBuilder('green_area')
      .addSelect('ST_Area(green_area.area_boundary_m)', 'areaSquareMeters')
      .where('green_area.validTo IS NULL')
      .orderBy('green_area.id')
  }

  private async loadFeatures(
    greenAreaQuery: SelectQueryBuilder<GreenAreaEntity>,
  ): Promise<GreenAreaFeatureDto[]> {
    const { entities, raw } = await greenAreaQuery.getRawAndEntities<{
      areaSquareMeters: number
    }>()

    return entities.map((greenArea, index) =>
      this.greenAreasMapper.toFeature(greenArea, raw[index].areaSquareMeters),
    )
  }

  async importGreenAreas(): Promise<GreenAreaImportDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const osmFeatures = await this.geodataFileReader.readFeatures()

    const candidates = osmFeatures
      .map((osmFeature) => this.greenAreasMapper.toCandidate(osmFeature))
      .filter((candidate) => candidate !== null)
    const candidatesInCity = await this.clipToCity(candidates, cityId)

    const storedNames = await this.findStoredNames(cityId)
    const updatedCount = candidatesInCity.filter((candidate) =>
      storedNames.has(this.toOsmKey(candidate)),
    ).length

    await this.saveGreenAreas(candidatesInCity, storedNames, cityId)

    const importResult = this.greenAreasMapper.toImportDto(
      candidatesInCity.length - updatedCount,
      updatedCount,
      candidates.length - candidatesInCity.length,
    )
    this.logger.log(`Imported green areas: ${JSON.stringify(importResult)}`)

    return importResult
  }

  private async clipToCity(
    candidates: GreenAreaCandidate[],
    cityId: number,
  ): Promise<GreenAreaCandidate[]> {
    const boundaries = candidates.map((candidate) => candidate.areaBoundary)
    const clippedRows: { position: number; boundary: MultiPolygon }[] =
      await this.greenAreaRepository.query(CLIP_TO_CITY_QUERY, [
        JSON.stringify(boundaries),
        cityId,
      ])

    return clippedRows.map(({ position, boundary }) => ({
      ...candidates[position - 1],
      areaBoundary: boundary,
    }))
  }

  private async findStoredNames(cityId: number): Promise<Map<string, string>> {
    const storedGreenAreas = await this.greenAreaRepository.find({
      select: { id: true, osmType: true, osmId: true, name: true },
      where: { cityId },
    })

    return new Map(
      storedGreenAreas.map((greenArea) => [
        this.toOsmKey(greenArea),
        greenArea.name,
      ]),
    )
  }

  private async saveGreenAreas(
    candidates: GreenAreaCandidate[],
    storedNames: Map<string, string>,
    cityId: number,
  ): Promise<void> {
    if (candidates.length === 0) {
      return
    }

    const lastNameNumbers = this.findLastNameNumbers(storedNames)
    const greenAreas = candidates.map(({ osmName, ...candidate }) => ({
      ...candidate,
      cityId,
      source: GreenAreaSource.OSM,
      name:
        osmName ??
        storedNames.get(this.toOsmKey(candidate)) ??
        this.generateName(candidate.type, lastNameNumbers),
    }))

    await this.greenAreaRepository.upsert(greenAreas, ['osmType', 'osmId'])
  }

  private findLastNameNumbers(
    storedNames: Map<string, string>,
  ): Map<string, number> {
    const lastNameNumbers = new Map<string, number>()

    for (const storedName of storedNames.values()) {
      const nameParts = GENERATED_NAME.exec(storedName)

      if (nameParts) {
        const [, type, nameNumber] = nameParts
        const lastNumber = lastNameNumbers.get(type) ?? 0
        lastNameNumbers.set(type, Math.max(lastNumber, Number(nameNumber)))
      }
    }

    return lastNameNumbers
  }

  private generateName(
    type: GreenType,
    lastNameNumbers: Map<string, number>,
  ): string {
    const nextNumber = (lastNameNumbers.get(type) ?? 0) + 1
    lastNameNumbers.set(type, nextNumber)

    return `${type}_${nextNumber}`
  }

  private toOsmKey({
    osmType,
    osmId,
  }: Pick<GreenAreaEntity, 'osmType' | 'osmId'>): string {
    return `${osmType}/${osmId}`
  }
}
