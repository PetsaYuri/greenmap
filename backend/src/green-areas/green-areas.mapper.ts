import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { Feature, MultiPolygon } from 'geojson'
import { GeoJsonType } from '../utils/geojson/enums/geojson-type.enum.js'
import type { OsmFeatureProperties } from '../utils/osm/interfaces/osm-feature-properties.interface.js'
import { GreenType } from '../shared/enums/green-type.js'
import { GreenAreaCollectionDto } from './dto/green-area-collection.dto.js'
import { GreenAreaFeatureDto } from './dto/green-area-feature.dto.js'
import { GreenAreaImportDto } from './dto/green-area-import.dto.js'
import { GreenAreaPropertiesDto } from './dto/green-area-properties.dto.js'
import { GreenAreaEntity } from './green-area.entity.js'
import type { GreenAreaCandidate } from './interfaces/green-area-candidate.interface.js'

@Injectable()
export class GreenAreasMapper {
  toFeature(
    { id, name, type, crownShare, age, areaBoundary }: GreenAreaEntity,
    areaSquareMeters: number,
  ): GreenAreaFeatureDto {
    const properties = plainToInstance(GreenAreaPropertiesDto, {
      id,
      name,
      type,
      crownShare,
      age,
      areaSquareMeters: Math.round(areaSquareMeters),
    })

    return plainToInstance(GreenAreaFeatureDto, {
      type: GeoJsonType.FEATURE,
      geometry: areaBoundary,
      properties,
    })
  }

  toFeatureCollection(features: GreenAreaFeatureDto[]): GreenAreaCollectionDto {
    return plainToInstance(GreenAreaCollectionDto, {
      type: GeoJsonType.FEATURE_COLLECTION,
      features,
    })
  }

  toImportDto(
    created: number,
    updated: number,
    outsideCity: number,
  ): GreenAreaImportDto {
    return plainToInstance(GreenAreaImportDto, {
      created,
      updated,
      outsideCity,
    })
  }

  toCandidate({
    geometry,
    properties,
  }: Feature<MultiPolygon, OsmFeatureProperties>): GreenAreaCandidate | null {
    const type = this.toGreenType(properties)
    if (!type) return null

    return {
      osmType: properties['@type'],
      osmId: properties['@id'],
      osmName: properties.name ? String(properties.name) : null,
      type,
      areaBoundary: geometry,
    }
  }

  toGreenType({
    leisure,
    landuse,
    natural,
  }: Record<string, unknown>): GreenType | null {
    if (leisure === 'park') return GreenType.PARK
    if (leisure === 'garden') return GreenType.SQUARE
    if (landuse === 'forest' || natural === 'wood') return GreenType.FOREST
    if (landuse === 'grass' || landuse === 'meadow' || leisure === 'common') {
      return GreenType.LAWN
    }
    return null
  }
}
