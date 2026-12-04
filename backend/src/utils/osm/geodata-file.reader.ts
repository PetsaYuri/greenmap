import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import type { Feature, FeatureCollection, MultiPolygon } from 'geojson'
import { readFile } from 'node:fs/promises'
import { OsmType } from './enums/osm-type.enum.js'
import type { OsmBoundary } from './interfaces/osm-boundary.interface.js'
import type { OsmFeatureProperties } from './interfaces/osm-feature-properties.interface.js'

@Injectable()
export class GeodataFileReader {
  constructor(private readonly configService: ConfigService) {}

  async findBoundary(relationId: number): Promise<OsmBoundary> {
    const osmFeatures = await this.readFeatures()
    const boundaryFeature = osmFeatures.find(
      ({ properties }) =>
        properties['@type'] === OsmType.RELATION &&
        properties['@id'] === relationId,
    )

    if (!boundaryFeature) {
      throw new Error(`Relation ${relationId} is not in the geodata file`)
    }

    return {
      name: String(boundaryFeature.properties.name),
      geometry: boundaryFeature.geometry,
    }
  }

  async readFeatures(): Promise<Feature<MultiPolygon, OsmFeatureProperties>[]> {
    const geodataPath = this.configService.get<string>('GEODATA_FILE')!
    const featureCollection = JSON.parse(
      await readFile(geodataPath, 'utf8'),
    ) as FeatureCollection<MultiPolygon, OsmFeatureProperties>

    return featureCollection.features.filter(
      ({ geometry, properties }) =>
        geometry.type === 'MultiPolygon' && Boolean(properties['@id']),
    )
  }
}
