import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { Feature, LineString, MultiPolygon } from 'geojson'
import { GeoJsonType } from '../utils/geojson/enums/geojson-type.enum.js'
import type { OsmFeatureProperties } from '../utils/osm/interfaces/osm-feature-properties.interface.js'
import { CONTEXT_LINE_RULES } from './config/context-line-rules.config.js'
import { CONTEXT_POLYGON_RULES } from './config/context-polygon-rules.config.js'
import { ContextObjectEntity } from './context-object.entity.js'
import { ContextObjectCollectionDto } from './dto/context-object-collection.dto.js'
import { ContextObjectFeatureDto } from './dto/context-object-feature.dto.js'
import { ContextObjectImportDto } from './dto/context-object-import.dto.js'
import { ContextObjectPropertiesDto } from './dto/context-object-properties.dto.js'
import type { ContextCandidate } from './interfaces/context-candidate.interface.js'

@Injectable()
export class ContextObjectsMapper {
  toFeature(
    { id, category, kind, osmType, osmId, areaBoundary }: ContextObjectEntity,
    areaSquareMeters: number,
  ): ContextObjectFeatureDto {
    const properties = plainToInstance(ContextObjectPropertiesDto, {
      id,
      category,
      kind,
      osmType,
      osmId,
      areaSquareMeters: Math.round(areaSquareMeters),
    })

    return plainToInstance(ContextObjectFeatureDto, {
      type: GeoJsonType.FEATURE,
      geometry: areaBoundary,
      properties,
    })
  }

  toFeatureCollection(
    features: ContextObjectFeatureDto[],
  ): ContextObjectCollectionDto {
    return plainToInstance(ContextObjectCollectionDto, {
      type: GeoJsonType.FEATURE_COLLECTION,
      features,
    })
  }

  toPolygonCandidate({
    geometry,
    properties,
  }: Feature<MultiPolygon, OsmFeatureProperties>): ContextCandidate | null {
    for (const [tag, categories] of Object.entries(CONTEXT_POLYGON_RULES)) {
      const kind = properties[tag]

      if (typeof kind === 'string' && Object.hasOwn(categories, kind)) {
        return {
          osmType: properties['@type'],
          osmId: properties['@id'],
          category: categories[kind],
          kind,
          geometry,
          bufferMeters: 0,
        }
      }
    }

    return null
  }

  toLineCandidate({
    geometry,
    properties,
  }: Feature<LineString, OsmFeatureProperties>): ContextCandidate | null {
    if (properties.tunnel) {
      return null
    }

    for (const [tag, rules] of Object.entries(CONTEXT_LINE_RULES)) {
      const kind = properties[tag]

      if (typeof kind === 'string' && Object.hasOwn(rules, kind)) {
        return {
          osmType: properties['@type'],
          osmId: properties['@id'],
          category: rules[kind].category,
          kind,
          geometry,
          bufferMeters: rules[kind].widthMeters,
        }
      }
    }

    return null
  }

  toImportDto(
    created: number,
    updated: number,
    outsideCity: number,
  ): ContextObjectImportDto {
    return plainToInstance(ContextObjectImportDto, {
      created,
      updated,
      outsideCity,
    })
  }
}
