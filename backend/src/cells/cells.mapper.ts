import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { GeoJsonType } from '../utils/geojson/enums/geojson-type.enum.js'
import { CellIndicatorEntity } from './cell-indicator.entity.js'
import { CellEntity } from './cell.entity.js'
import { CellIndicatorsDto } from './dto/cell-indicators.dto.js'
import { CellCollectionDto } from './dto/cell-collection.dto.js'
import { CellFeatureDto } from './dto/cell-feature.dto.js'
import { CellGenerationDto } from './dto/cell-generation.dto.js'
import { CellPropertiesDto } from './dto/cell-properties.dto.js'
import type { GridCell } from './interfaces/grid-cell.interface.js'

@Injectable()
export class CellsMapper {
  toEntity(
    { lowerLeftX, lowerLeftY, cellBoundary, areaBoundary }: GridCell,
    cityId: number,
    cellSize: number,
  ): Omit<CellEntity, 'id' | 'areaSquareMeters'> {
    return {
      cityId,
      inspireCode: this.toInspireCode(lowerLeftX, lowerLeftY, cellSize),
      cellBoundary,
      areaBoundary,
    }
  }

  toFeature({
    id,
    inspireCode,
    areaSquareMeters,
    areaBoundary,
    indicator,
  }: CellEntity): CellFeatureDto {
    const properties = plainToInstance(CellPropertiesDto, {
      id,
      inspireCode,
      areaSquareMeters: Math.round(areaSquareMeters),
      indicators: indicator ? this.toIndicatorsDto(indicator) : null,
    })

    return plainToInstance(CellFeatureDto, {
      type: GeoJsonType.FEATURE,
      geometry: areaBoundary,
      properties,
    })
  }

  toFeatureCollection(features: CellFeatureDto[]): CellCollectionDto {
    return plainToInstance(CellCollectionDto, {
      type: GeoJsonType.FEATURE_COLLECTION,
      features,
    })
  }

  toGenerationDto(
    created: number,
    updated: number,
    removed: number,
  ): CellGenerationDto {
    return plainToInstance(CellGenerationDto, { created, updated, removed })
  }

  private toIndicatorsDto({
    greeningShare,
    crownCover,
    accessShare,
    cooling,
    co2Absorption,
    pollutantRemoval,
    crownAreaSquareMeters,
    greenAreaSquareMeters,
    buildingsTotal,
    buildingsWithAccess,
  }: CellIndicatorEntity): CellIndicatorsDto {
    return plainToInstance(CellIndicatorsDto, {
      greeningShare,
      crownCover,
      accessShare,
      cooling,
      co2Absorption,
      pollutantRemoval,
      crownAreaSquareMeters: Math.round(crownAreaSquareMeters),
      greenAreaSquareMeters: Math.round(greenAreaSquareMeters),
      buildingsTotal,
      buildingsWithAccess,
    })
  }

  private toInspireCode(
    lowerLeftX: number,
    lowerLeftY: number,
    cellSize: number,
  ): string {
    const resolution =
      cellSize % 1000 === 0 ? `${cellSize / 1000}km` : `${cellSize}m`
    let divisor = 1

    while (cellSize % (divisor * 10) === 0) {
      divisor *= 10
    }

    return `${resolution}N${lowerLeftY / divisor}E${lowerLeftX / divisor}`
  }
}
