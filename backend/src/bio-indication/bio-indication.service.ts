import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CitiesService } from '../cities/cities.service.js'
import { SURVEY_GRID_SQUARES } from '../shared/constants/survey-grid-squares.js'
import type { BarkGroup } from '../shared/enums/bark-group.js'
import { ObservationStatus } from '../shared/enums/observation-status.js'
import { OrganismGroup } from '../shared/enums/organism-group.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppPaginationQueryDto } from '../utils/pagination/dto/app-pagination-query.dto.js'
import { AppResponse } from '../utils/response/app-response.js'
import { BioIndicationMapper } from './bio-indication.mapper.js'
import { BioObservationEntity } from './bio-observation.entity.js'
import { BioCellsDto } from './dto/bio-cells.dto.js'
import { CreateObservationRequestDto } from './dto/create-observation-request.dto.js'
import { ObservationDto } from './dto/observation.dto.js'
import { ReviewObservationRequestDto } from './dto/review-observation-request.dto.js'
import { ReviewObservationDto } from './dto/review-observation.dto.js'
import { TreeSpeciesDto } from './dto/tree-species.dto.js'
import type { CellBioIndicator } from './interfaces/cell-bio-indicator.interface.js'
import type { LocationCheck } from './interfaces/location-check.interface.js'
import { CHECK_OBSERVATION_LOCATION_QUERY } from './queries/check-observation-location.query.js'
import { FIND_CELL_BIO_INDICATORS_QUERY } from './queries/find-cell-bio-indicators.query.js'
import { TreeSpeciesEntity } from './tree-species.entity.js'

@Injectable()
export class BioIndicationService {
  constructor(
    @InjectRepository(BioObservationEntity)
    private readonly bioObservationRepository: Repository<BioObservationEntity>,
    @InjectRepository(TreeSpeciesEntity)
    private readonly treeSpeciesRepository: Repository<TreeSpeciesEntity>,
    private readonly citiesService: CitiesService,
    private readonly configService: ConfigService,
    private readonly bioIndicationMapper: BioIndicationMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
  ) {}

  async findTreeSpecies(): Promise<TreeSpeciesDto[]> {
    const treeSpecies = await this.treeSpeciesRepository.find({
      order: { nameUk: 'ASC' },
    })

    return treeSpecies.map((species) =>
      this.bioIndicationMapper.toTreeSpeciesDto(species),
    )
  }

  async findCellIndicators(barkGroup: BarkGroup): Promise<BioCellsDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const indicators: CellBioIndicator[] =
      await this.bioObservationRepository.query(
        FIND_CELL_BIO_INDICATORS_QUERY,
        [
          cityId,
          ObservationStatus.CONFIRMED,
          barkGroup,
          this.configService.get<number>('BIO_OBSERVATION_PERIOD_MONTHS')!,
          SURVEY_GRID_SQUARES,
          this.configService.get<string>('APP_TIME_ZONE')!,
        ],
      )

    return this.bioIndicationMapper.toBioCellsDto(
      barkGroup,
      this.configService.get<number>('BIO_MIN_TREES_PER_CELL')!,
      indicators,
    )
  }

  async findObservations(
    userId: number,
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ObservationDto[]>> {
    const { page, size } = paginationQuery
    const [observations, total] =
      await this.bioObservationRepository.findAndCount({
        where: { userId },
        relations: { treeSpecies: true },
        order: { createdAt: 'DESC', id: 'DESC' },
        skip: page * size,
        take: size,
      })

    return new AppResponse(
      observations.map((observation) =>
        this.bioIndicationMapper.toObservationDto(observation),
      ),
      this.appPaginationMapper.toPagination(paginationQuery, total),
    )
  }

  async findNewObservations(
    paginationQuery: AppPaginationQueryDto,
  ): Promise<AppResponse<ReviewObservationDto[]>> {
    const { page, size } = paginationQuery
    const [observations, total] = await this.bioObservationRepository
      .createQueryBuilder('observation')
      .leftJoinAndSelect('observation.treeSpecies', 'treeSpecies')
      .addSelect('observation.photos')
      .where('observation.status = :status', { status: ObservationStatus.NEW })
      .orderBy('observation.createdAt', 'ASC')
      .addOrderBy('observation.id', 'ASC')
      .skip(page * size)
      .take(size)
      .getManyAndCount()

    return new AppResponse(
      observations.map((observation) =>
        this.bioIndicationMapper.toReviewObservationDto(observation),
      ),
      this.appPaginationMapper.toPagination(paginationQuery, total),
    )
  }

  async reviewObservation(
    adminId: number,
    id: number,
    request: ReviewObservationRequestDto,
  ): Promise<void> {
    const observation = await this.loadNewObservationOrThrow(id)

    if (request.status === ObservationStatus.REJECTED) {
      await this.bioObservationRepository.update(id, {
        status: request.status,
        rejectionReason: request.rejectionReason,
      })

      return
    }

    const corrected = await this.toCorrectedValues(observation, request)
    const previous = this.toSurveyValues(observation)
    const isCorrected = JSON.stringify(corrected) !== JSON.stringify(previous)

    await this.bioObservationRepository.update(id, {
      ...corrected,
      status: request.status,
      previousVersions: isCorrected
        ? [
            ...observation.previousVersions,
            {
              ...previous,
              correctedBy: adminId,
              correctedAt: new Date().toISOString(),
            },
          ]
        : observation.previousVersions,
    })
  }

  async createObservation(
    userId: number,
    request: CreateObservationRequestDto,
  ): Promise<ObservationDto> {
    this.checkAccuracy(request.accuracyMeters)
    this.checkDate(request.observedOn)

    const treeSpecies = await this.loadTreeSpeciesOrThrow(request.treeSpeciesId)
    const cityId = await this.citiesService.getImportedCityId()
    const { isNearBorder, isPossibleDuplicate } = await this.checkLocation(
      cityId,
      request,
    )
    const isMossSurvey = request.organismGroup === OrganismGroup.MOSSES

    const observation = await this.bioObservationRepository.save(
      this.bioObservationRepository.create({
        userId,
        cityId,
        treeSpeciesId: treeSpecies.id,
        trunkGirthCm: request.trunkGirthCm,
        location: {
          type: 'Point',
          coordinates: [request.longitude, request.latitude],
        },
        accuracyMeters: request.accuracyMeters,
        observedOn: request.observedOn,
        organismGroup: request.organismGroup,
        lichenSpecies: isMossSurvey
          ? []
          : request.lichenSpecies!.map(({ name, squares }) => ({
              name,
              squares,
            })),
        mossSquares: isMossSurvey ? request.mossSquares : null,
        status: ObservationStatus.NEW,
        photos: request.photos,
        isNearBorder,
        isPossibleDuplicate,
      }),
    )

    return this.bioIndicationMapper.toObservationDto({
      ...observation,
      treeSpecies,
    })
  }

  private async loadNewObservationOrThrow(
    id: number,
  ): Promise<BioObservationEntity> {
    const observation = await this.bioObservationRepository.findOneBy({ id })

    if (!observation) {
      throw new NotFoundException(`Observation ${id} does not exist`)
    }

    if (observation.status !== ObservationStatus.NEW) {
      throw new ConflictException('The observation has already been reviewed')
    }

    return observation
  }

  private async toCorrectedValues(
    observation: BioObservationEntity,
    request: ReviewObservationRequestDto,
  ) {
    const isMossSurvey = observation.organismGroup === OrganismGroup.MOSSES
    const treeSpeciesId = request.treeSpeciesId ?? observation.treeSpeciesId

    await this.loadTreeSpeciesOrThrow(treeSpeciesId)

    return this.toSurveyValues({
      treeSpeciesId,
      lichenSpecies: isMossSurvey
        ? observation.lichenSpecies
        : (request.lichenSpecies ?? observation.lichenSpecies),
      mossSquares: isMossSurvey
        ? (request.mossSquares ?? observation.mossSquares)
        : observation.mossSquares,
    })
  }

  private toSurveyValues({
    treeSpeciesId,
    lichenSpecies,
    mossSquares,
  }: Pick<
    BioObservationEntity,
    'treeSpeciesId' | 'lichenSpecies' | 'mossSquares'
  >) {
    return {
      treeSpeciesId,
      lichenSpecies: lichenSpecies.map(({ name, squares }) => ({
        name,
        squares,
      })),
      mossSquares,
    }
  }

  private checkAccuracy(accuracyMeters: number): void {
    const maxAccuracy = this.configService.get<number>(
      'BIO_MAX_LOCATION_ACCURACY_METERS',
    )!

    if (accuracyMeters > maxAccuracy) {
      throw new BadRequestException(
        `The location accuracy must be ${maxAccuracy} m or better, specify the location more precisely`,
      )
    }
  }

  private checkDate(observedOn: string): void {
    const today = new Date().toLocaleDateString('en-CA', {
      timeZone: this.configService.get<string>('APP_TIME_ZONE')!,
    })

    if (observedOn > today) {
      throw new BadRequestException(
        'The observation date cannot be in the future',
      )
    }
  }

  private async loadTreeSpeciesOrThrow(id: number): Promise<TreeSpeciesEntity> {
    const treeSpecies = await this.treeSpeciesRepository.findOneBy({ id })

    if (!treeSpecies) {
      throw new BadRequestException(`Tree species ${id} does not exist`)
    }

    return treeSpecies
  }

  private async checkLocation(
    cityId: number,
    {
      longitude,
      latitude,
      accuracyMeters,
      organismGroup,
      treeSpeciesId,
    }: CreateObservationRequestDto,
  ): Promise<LocationCheck> {
    const [locationCheck]: LocationCheck[] =
      await this.bioObservationRepository.query(
        CHECK_OBSERVATION_LOCATION_QUERY,
        [
          longitude,
          latitude,
          accuracyMeters,
          cityId,
          organismGroup,
          treeSpeciesId,
          ObservationStatus.REJECTED,
        ],
      )

    if (!locationCheck) {
      throw new BadRequestException('The tree is not inside the city')
    }

    return locationCheck
  }
}
