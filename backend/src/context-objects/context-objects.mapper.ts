import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import type { Feature, LineString, MultiPolygon } from 'geojson'
import type { OsmFeatureProperties } from '../utils/osm/interfaces/osm-feature-properties.interface.js'
import { CONTEXT_LINE_RULES } from './config/context-line-rules.config.js'
import { CONTEXT_POLYGON_RULES } from './config/context-polygon-rules.config.js'
import { ContextObjectImportDto } from './dto/context-object-import.dto.js'
import type { ContextCandidate } from './interfaces/context-candidate.interface.js'

@Injectable()
export class ContextObjectsMapper {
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
