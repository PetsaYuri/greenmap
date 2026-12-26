import { Injectable, Logger, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { In, Repository, SelectQueryBuilder } from 'typeorm'
import { BaselineVersionEntity } from '../baselines/baseline-version.entity.js'
import { CitiesService } from '../cities/cities.service.js'
import { ModelParamsService } from '../model-params/model-params.service.js'
import { MODEL_PARAM_KEYS } from '../utils/constants/model-param-keys.js'
import { AppPaginationMapper } from '../utils/pagination/app-pagination.mapper.js'
import { AppResponse } from '../utils/response/app-response.js'
import { CellIndicatorEntity } from './cell-indicator.entity.js'
import { CellEntity } from './cell.entity.js'
import { CellsMapper } from './cells.mapper.js'
import { CellCollectionDto } from './dto/cell-collection.dto.js'
import { CellFeatureDto } from './dto/cell-feature.dto.js'
import { CellGenerationDto } from './dto/cell-generation.dto.js'
import { CellsQueryDto } from './dto/cells-query.dto.js'
import type { GridCell } from './interfaces/grid-cell.interface.js'
import { GENERATE_CELLS_QUERY } from './queries/generate-cells.query.js'

@Injectable()
export class CellsService {
  private readonly logger = new Logger(CellsService.name)

  constructor(
    @InjectRepository(CellEntity)
    private readonly cellRepository: Repository<CellEntity>,
    private readonly citiesService: CitiesService,
    private readonly modelParamsService: ModelParamsService,
    private readonly cellsMapper: CellsMapper,
    private readonly appPaginationMapper: AppPaginationMapper,
  ) {}

  async findAll(
    cellsQuery: CellsQueryDto,
  ): Promise<AppResponse<CellCollectionDto>> {
    const { cityId, page, size } = cellsQuery
    const cellQuery = this.createReadQuery()

    if (cityId) {
      cellQuery.andWhere('cell.cityId = :cityId', { cityId })
    }

    const [cells, total] = await cellQuery
      .skip(page * size)
      .take(size)
      .getManyAndCount()

    return new AppResponse(
      this.cellsMapper.toFeatureCollection(
        cells.map((cell) => this.cellsMapper.toFeature(cell)),
      ),
      this.appPaginationMapper.toPagination(cellsQuery, total),
    )
  }

  async findById(id: number): Promise<CellFeatureDto> {
    const cell = await this.createReadQuery()
      .where('cell.id = :id', { id })
      .getOne()

    if (!cell) {
      throw new NotFoundException(`Cell ${id} not found`)
    }

    return this.cellsMapper.toFeature(cell)
  }

  private createReadQuery(): SelectQueryBuilder<CellEntity> {
    return this.cellRepository
      .createQueryBuilder('cell')
      .leftJoin(
        BaselineVersionEntity,
        'baselineVersion',
        'baselineVersion.cityId = cell.cityId AND baselineVersion.isCurrent',
      )
      .leftJoinAndMapOne(
        'cell.indicator',
        CellIndicatorEntity,
        'indicator',
        'indicator.cellId = cell.id AND indicator.baselineVersionId = baselineVersion.id',
      )
      .orderBy('cell.id')
  }

  async generateCells(): Promise<CellGenerationDto> {
    const cityId = await this.citiesService.getImportedCityId()
    const { value: cellSize } = await this.modelParamsService.findByKey(
      MODEL_PARAM_KEYS.CELL_SIZE,
    )

    const gridCells: GridCell[] = await this.cellRepository.query(
      GENERATE_CELLS_QUERY,
      [cityId, cellSize],
    )

    const cells = gridCells.map((gridCell) =>
      this.cellsMapper.toEntity(gridCell, cityId, cellSize),
    )

    const generatedCodes = new Set(cells.map((cell) => cell.inspireCode))
    const generationResult = await this.cellRepository.manager.transaction(
      async (entityManager) => {
        const cellRepository = entityManager.getRepository(CellEntity)
        const storedCells = await cellRepository.find({
          select: { id: true, inspireCode: true },
          where: { cityId },
        })

        const storedCodes = new Set(
          storedCells.map((storedCell) => storedCell.inspireCode),
        )

        const removedIds = storedCells
          .filter((storedCell) => !generatedCodes.has(storedCell.inspireCode))
          .map((storedCell) => storedCell.id)

        if (removedIds.length > 0) {
          await cellRepository.delete({ id: In(removedIds) })
        }

        if (cells.length > 0) {
          await cellRepository.upsert(cells, ['cityId', 'inspireCode'])
        }

        const updatedCount = cells.filter((cell) =>
          storedCodes.has(cell.inspireCode),
        ).length

        return this.cellsMapper.toGenerationDto(
          cells.length - updatedCount,
          updatedCount,
          removedIds.length,
        )
      },
    )
    this.logger.log(`Generated cells: ${JSON.stringify(generationResult)}`)

    return generationResult
  }
}
