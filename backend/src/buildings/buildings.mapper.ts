import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { Feature, MultiPolygon } from 'geojson'
import { GeoJsonType } from '../utils/geojson/enums/geojson-type.enum.js'
import type { OsmFeatureProperties } from '../utils/osm/interfaces/osm-feature-properties.interface.js'
import { BuildingEntity } from './building.entity.js'
import { BuildingCollectionDto } from './dto/building-collection.dto.js'
import { BuildingFeatureDto } from './dto/building-feature.dto.js'
import { BuildingImportDto } from './dto/building-import.dto.js'
import { BuildingPropertiesDto } from './dto/building-properties.dto.js'
import type { BuildingCandidate } from './interfaces/building-candidate.interface.js'

@Injectable()
export class BuildingsMapper {
  toFeature(
    { id, osmType, osmId, areaBoundary }: BuildingEntity,
    areaSquareMeters: number,
  ): BuildingFeatureDto {
    const properties = plainToInstance(BuildingPropertiesDto, {
      id,
      osmType,
      osmId,
      areaSquareMeters: Math.round(areaSquareMeters),
    })

    return plainToInstance(BuildingFeatureDto, {
      type: GeoJsonType.FEATURE,
      geometry: areaBoundary,
      properties,
    })
  }

  toFeatureCollection(features: BuildingFeatureDto[]): BuildingCollectionDto {
    return plainToInstance(BuildingCollectionDto, {
      type: GeoJsonType.FEATURE_COLLECTION,
      features,
    })
  }

  toCandidate({
    geometry,
    properties,
  }: Feature<MultiPolygon, OsmFeatureProperties>): BuildingCandidate | null {
    if (!properties.building) {
      return null
    }

    return {
      osmType: properties['@type'],
      osmId: properties['@id'],
      areaBoundary: geometry,
    }
  }

  toImportDto(
    created: number,
    updated: number,
    outsideCity: number,
  ): BuildingImportDto {
    return plainToInstance(BuildingImportDto, {
      created,
      updated,
      outsideCity,
    })
  }
}
