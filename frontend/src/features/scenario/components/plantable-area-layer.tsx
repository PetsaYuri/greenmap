'use client'

import type { Feature, MultiPolygon, Polygon as GeoJsonPolygon } from 'geojson'
import L from 'leaflet'
import { Pane, Polygon } from 'react-leaflet'
import type { PlantableAreaLayerProps } from './interfaces/plantable-area-layer-props.interface'

const PLANTABLE_AREA_PANE_NAME = 'plantable-areas'
const PLANTABLE_AREA_PANE_Z_INDEX = Number(
  process.env.NEXT_PUBLIC_MAP_PLANTABLE_AREAS_PANE_Z_INDEX,
)

function toPositions({
  geometry,
}: Feature<GeoJsonPolygon | MultiPolygon>): L.LatLng[][] | L.LatLng[][][] {
  return geometry.type === 'Polygon'
    ? (L.GeoJSON.coordsToLatLngs(geometry.coordinates, 1) as L.LatLng[][])
    : (L.GeoJSON.coordsToLatLngs(geometry.coordinates, 2) as L.LatLng[][][])
}

export function PlantableAreaLayer({
  plantableGeometries,
  overlappingPlantingIds,
}: PlantableAreaLayerProps) {
  return (
    <Pane
      name={PLANTABLE_AREA_PANE_NAME}
      style={{ zIndex: PLANTABLE_AREA_PANE_Z_INDEX, pointerEvents: 'none' }}
    >
      {[...plantableGeometries].map(([id, geometry]) => {
        if (!geometry) {
          return null
        }

        const isOverlapping = overlappingPlantingIds.has(id)

        return (
          <Polygon
            key={`${id}-${isOverlapping}`}
            positions={toPositions(geometry)}
            interactive={false}
            className={
              isOverlapping
                ? 'plantable-area plantable-area-overlapping'
                : 'plantable-area'
            }
          />
        )
      })}
    </Pane>
  )
}
